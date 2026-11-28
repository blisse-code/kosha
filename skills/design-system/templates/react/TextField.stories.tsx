import type { Meta, StoryObj } from '@storybook/react';
import { TextField } from './TextField';

const meta: Meta<typeof TextField> = { title: 'Inputs/TextField', component: TextField, args: { label: 'Weekly amount', hint: 'In rupees, for example 1,500' } };
export default meta;
type Story = StoryObj<typeof TextField>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: '1,500' } };
export const WithError: Story = { args: { defaultValue: 'abc', error: 'Enter an amount in numbers, like 1,500' } };
export const Disabled: Story = { args: { disabled: true } };
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: '1,500' } };
