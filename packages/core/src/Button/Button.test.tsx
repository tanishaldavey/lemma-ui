import {  render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Button from './Button';

describe('Button', () => {
  it('should render', () => {
    const { container } = render(
      <Button
        onClick={() => console.log('test')}
      >
        Test Button
      </Button>,
    );
    expect(container).not.toBe(null);
  });
});
