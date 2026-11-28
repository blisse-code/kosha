import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from './Button';
import { Dialog } from './Dialog';

const meta: Meta<typeof Dialog> = { title: 'Overlays/Dialog', component: Dialog };
export default meta;

function Demo({ destructive = false }: { destructive?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{destructive ? 'Delete project' : 'Rename project'}</Button>
      <Dialog open={open} onClose={() => setOpen(false)} title={destructive ? 'Delete this project?' : 'Rename project'}
        actions={<><Button onClick={() => setOpen(false)}>{destructive ? 'Keep project' : 'Cancel'}</Button><Button variant={destructive ? 'destructive' : 'primary'} onClick={() => setOpen(false)}>{destructive ? 'Delete project' : 'Save name'}</Button></>}>
        <p>{destructive ? 'Its files and history go with it. You cannot undo this.' : 'The new name shows everywhere the project appears.'}</p>
      </Dialog>
    </>
  );
}
export const Default: StoryObj = { render: () => <Demo /> };
export const Destructive: StoryObj = { render: () => <Demo destructive /> };
