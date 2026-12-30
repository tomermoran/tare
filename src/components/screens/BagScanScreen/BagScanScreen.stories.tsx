import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import messages from "@/i18n/messages/en.json";
import { PhoneFrame } from "../PhoneFrame";
import {
  BagFormExample,
  ReadingExample,
  readFront,
  readHebrew,
  ReviewExample,
  SCAN_OUTCOMES,
  ScanWalkthrough,
  StartExample,
} from "./scanExamples";

/*
 * SCR-BAG-SCAN (specs/001-scan-a-bag): every screen and state of scanning a
 * bag, and the whole flow to click through. Coffees and photos are made up.
 */

const { scan, actions, bag, catalog } = messages;

const meta = {
  title: "Screens/Scan a bag",
  component: ScanWalkthrough,
  parameters: { layout: "fullscreen" },
  argTypes: { outcome: { control: "select", options: SCAN_OUTCOMES } },
  decorators: [
    (Story, { parameters }) =>
      parameters.desktop ? (
        // As the app's task layout shows it on a wide screen.
        <div className="min-h-dvh bg-paper">
          <main className="mx-auto flex w-full max-w-md flex-col px-4 pt-4 pb-6">
            <Story />
          </main>
        </div>
      ) : (
        <div className="flex justify-center p-4">
          <PhoneFrame>
            <Story />
          </PhoneFrame>
        </div>
      ),
  ],
} satisfies Meta<typeof ScanWalkthrough>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Click through it. The `outcome` control changes what the scan does. */
export const Walkthrough: Story = {
  args: { outcome: "some" },
};

/** From a photo with details missing, through the other side, to saving. */
export const WalkthroughTested: Story = {
  args: { outcome: "some", readMs: 50 },
  tags: ["!dev", "!autodocs"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: scan.takePhoto }));
    await userEvent.click(await canvas.findByRole("button", { name: scan.addSecond }));
    await waitFor(() => expect(canvas.getByLabelText(catalog.tastingNotes)).toHaveValue("Hazelnut, Cocoa"));
    await expect(canvas.queryByRole("button", { name: scan.addSecond })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: bag.save }));
    await expect(await canvas.findByRole("button", { name: scan.takePhoto })).toBeVisible();
  },
};

export const Start: Story = {
  render: () => <StartExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: scan.type })).toBeVisible();
    await expect(canvas.getByText(scan.privacy)).toBeVisible();
  },
};

export const StartNoCamera: Story = {
  render: () => <StartExample state="noCamera" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("button", { name: scan.takePhoto })).toBeNull();
    await expect(canvas.getByRole("button", { name: scan.choosePhoto })).toBeVisible();
  },
};

export const StartLimitReached: Story = {
  render: () => <StartExample state="limit" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("button", { name: scan.choosePhoto })).toBeNull();
    await expect(canvas.getByRole("button", { name: scan.type })).toBeVisible();
  },
};

export const Reading: Story = { render: () => <ReadingExample /> };

const offersTyping: Story["play"] = async ({ canvasElement }) => {
  await expect(within(canvasElement).getByRole("button", { name: scan.typeInstead })).toBeVisible();
};

export const ReadingSlow: Story = { render: () => <ReadingExample state="slow" />, play: offersTyping };

export const ReadingFailed: Story = { render: () => <ReadingExample state="failed" />, play: offersTyping };

/** The same photo would fail again, so only another photo is offered. */
export const NoLabelFound: Story = {
  render: () => <ReadingExample state="noLabel" photos="blank" />,
  play: async (context) => {
    await offersTyping(context);
    await expect(within(context.canvasElement).queryByRole("button", { name: actions.retry })).toBeNull();
  },
};

export const Offline: Story = { render: () => <ReadingExample state="offline" />, play: offersTyping };

export const CheckEverythingRead: Story = {
  render: () => <ReviewExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText(catalog.roaster)).toHaveValue("Example Roasters");
    await expect(canvas.getByRole("radio", { name: catalog.roast.Medium })).toBeChecked();
    await expect(canvas.queryByRole("button", { name: scan.addSecond })).toBeNull();
  },
};

/** What wasn't found stays empty and is named once, with the second photo on offer. */
export const CheckSomeMissing: Story = {
  render: () => <ReviewExample start={readFront} photos="front" missing={["notes", "weight"]} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText(catalog.tastingNotes)).toHaveValue("");
    await expect(canvas.getByRole("button", { name: scan.addSecond })).toBeVisible();
  },
};

export const CheckSecondPhotoAdded: Story = { render: () => <ReviewExample photos="both" /> };

/** Two photos and still no weight: no third is offered. */
export const CheckMissingAfterTwo: Story = {
  render: () => <ReviewExample start={readFront} photos="both" missing={["notes", "weight"]} />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole("button", { name: scan.addSecond })).toBeNull();
  },
};

/** Saving asks for the roaster, name and weight, and keeps the rest. */
export const CheckRequiredMissing: Story = {
  render: () => (
    <ReviewExample
      start={{ coffee: { ...readFront.coffee, roaster: "" }, bag: readFront.bag }}
      photos="both"
      missing={["roaster", "notes", "weight"]}
      showErrors
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText(catalog.roaster)).toBeInvalid();
    await expect(canvas.getByText(bag.weightRequired)).toBeInTheDocument();
    await expect(canvas.getByLabelText(catalog.bean)).toHaveValue("Morning Blend");
  },
};

export const CheckAlreadyInTare: Story = {
  render: () => <ReviewExample known />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("button", { name: scan.useKnown })).toBeVisible();
  },
};

/** After "Use this coffee": today's bag form, with the scanned weight kept. */
export const UsingTheKnownCoffee: Story = {
  render: () => <BagFormExample />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("radio", { name: "250g" })).toBeChecked();
  },
};

/** Names stay as printed; each field follows its own text's direction. */
export const CheckHebrewLabel: Story = {
  render: () => <ReviewExample start={readHebrew} photos="hebrew" missing={["roastLevel", "notes"]} />,
};

export const Saving: Story = { render: () => <ReviewExample state="saving" /> };

export const SaveFailed: Story = {
  render: () => <ReviewExample state="failed" />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText(bag.saveFailedTitle)).toBeInTheDocument();
  },
};

export const DesktopStart: Story = { parameters: { desktop: true }, render: () => <StartExample /> };
export const DesktopReading: Story = { parameters: { desktop: true }, render: () => <ReadingExample state="slow" /> };
export const DesktopCheck: Story = {
  parameters: { desktop: true },
  render: () => <ReviewExample start={readFront} photos="front" missing={["notes", "weight"]} />,
};

export const RightToLeft: Story = {
  globals: { direction: "rtl" },
  render: () => <ReviewExample start={readFront} photos="front" missing={["notes", "weight"]} />,
};
