// One story per state, so visual review and accessibility checks cover every state the spec lists.
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = { title: 'Actions/Button', component: Button, args: { children: 'Save changes' } };
export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: 'primary' } };
export const Secondary: Story = {};
export const Tertiary: Story = { args: { variant: 'tertiary' } };
export const Destructive: Story = { args: { variant: 'destructive', children: 'Delete project' } };
export const Loading: Story = { args: { variant: 'primary', loading: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Sizes: Story = { render: () => (<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Button size="sm">Small</Button><Button>Medium</Button><Button size="lg">Large</Button></div>) };
