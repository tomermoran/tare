import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { createTranslator } from "next-intl";
import { expect, userEvent, within } from "storybook/test";
import messages from "@/i18n/messages/en.json";
import { TasteDemo } from "./TasteDemo";

const { demo } = messages.landing;
const t = createTranslator({ locale: "en", messages });

const meta = {
  title: "Components/TasteDemo",
  component: TasteDemo,
  decorators: [(Story) => <div className="w-[358px]"><Story /></div>],
} satisfies Meta<typeof TasteDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Each taste gives the change the app itself would suggest. */
export const Tastes: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("status");
    const choose = (name: string) => userEvent.click(canvas.getByRole("radio", { name }));
    await expect(card).toHaveTextContent(t("suggest.change.grindFiner", { steps: 2 }));
    await choose(demo.bitter);
    await expect(card).toHaveTextContent(t("suggest.change.grindCoarser", { steps: 1 }));
    await choose(demo.weak);
    await expect(card).toHaveTextContent(t("suggest.change.yield", { from: "38 g", to: "34 g" }));
    await choose(demo.uneven);
    await expect(card).toHaveTextContent(t("suggest.change.puckScreen"));
  },
};

export const RightToLeft: Story = { globals: { direction: "rtl" } };
