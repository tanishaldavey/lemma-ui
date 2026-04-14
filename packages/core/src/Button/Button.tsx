import { ReactElement } from 'react';
import * as stylex from '@stylexjs/stylex';
import { ButtonSizes, ButtonVariants, ButtonProps } from './definitions/types';

const styles = stylex.create({
  base: {
    padding: '8px 16px',
    borderOutline: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#fff',
    transition: 'background-color 0.3s ease',
  },
  primary: {
    backgroundColor: '#007bff',
    ':hover': {
      backgroundColor: '#0069d9',
    },
  },
  secondary: {
    backgroundColor: '#6c757d',
    ':hover': {
      backgroundColor: '#5a6268',
    },
  },
  tiertiary: {
    backgroundColor: 'none',
    borderRadius: '0',
    color: "black",
    outline: 'none',
    // ':hover': {
    //   backgroundColor: '#138496',
    // },
  },
  danger: {
    backgroundColor: '#dc3545',
    ':hover': {
      backgroundColor: '#c82333',
    },
  },
  small: { padding: '4px 8px', fontSize: '12px' },
  medium: {
    padding: '8px 16px',
    fontSize: '14px',
  },
  large: {
    padding: '12px 24px',
    fontSize: '16px',
  },
});

const Button = ({
  children,
  disabled,
  onClick,
  onFocus,
  onHover,
  size = ButtonSizes.medium,
  variant = ButtonVariants.primary,
}: ButtonProps): ReactElement => {
  return (
    <button
      onClick={onClick}
      onFocus={onFocus}
      onMouseOver={onHover}
      disabled={disabled}
      {...stylex.props(styles.base, styles[variant], styles[size])}
    >
      {children}
    </button>
  );
};

export default Button;
