import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';
import { ButtonSizes, ButtonVariants } from './definitions/types';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  // This tells Storybook to generate a documentation page automatically
  tags: ['autodocs'],
  argTypes: {
    // Controls: This allows you to toggle styles in the Storybook UI
    variant: {
      control: 'select',
      options: Object.values(ButtonVariants),
    },
    size: {
      control: 'select',
      options: Object.values(ButtonSizes),
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// 1. The Default Lemma Button
export const Primary: Story = {
  args: {
    variant: ButtonVariants.primary,
    size: ButtonSizes.medium,
    children: 'Primary Button',
  },
};

// 2. The Secondary Variant
export const Secondary: Story = {
  args: {
    variant: ButtonVariants.secondary,
    size: ButtonSizes.medium,
    children: 'Secondary Button',
  },
};

// 3. Testing Sizes
export const Large: Story = {
  args: {
    variant: ButtonVariants.primary,
    size: ButtonSizes.large,
    children: 'Large Button',
  },
};

// 4. Testing Danger
export const Danger: Story = {
  args: {
    variant: ButtonVariants.danger,
    size: ButtonSizes.small,
    children: 'Delete Action',
  },
};