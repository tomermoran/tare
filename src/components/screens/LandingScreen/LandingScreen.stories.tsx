import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import messages from "@/i18n/messages/en.json";
import { LandingScreen } from "./LandingScreen";

const { landing } = messages;

const meta = {
  title: "Screens/Landing",
  component: LandingScreen,
  parameters: { layout: "fullscreen" },
  args: { startHref: "#start" },
} satisfies Meta<typeof LandingScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One promise, one way in (repeated at the end), and when not to choose Tare. */
export const Page: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { level: 1, name: landing.hero.title })).toBeVisible();
    const starts = canvas.getAllByRole("link", { name: landing.start });
    await expect(starts).toHaveLength(2);
    for (const link of starts) await expect(link).toHaveAttribute("href", args.startHref);
    await expect(canvas.getByText(landing.compare.not.title)).toBeVisible();
  },
};

export const Phone: Story = {
  parameters: { viewport: { options: { phone: { name: "Phone", styles: { width: "390px", height: "844px" } } } } },
  globals: { viewport: { value: "phone" } },
};

export const RightToLeft: Story = { globals: { direction: "rtl" } };
