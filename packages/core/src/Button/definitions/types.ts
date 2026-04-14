import { ReactElement } from "react";

export enum ButtonSizes {
    small = 'small',
    medium = 'medium',
    large = 'large'
}

export enum ButtonVariants {
    primary = 'primary',
    secondary = 'secondary',
    tiertiary = 'tiertiary',
    danger = 'danger'
}   

export interface ButtonProps {
    children: string | ReactElement;
    disabled?: boolean;
    onClick?: () => void;
    onFocus?: () => void;
    onHover?: () => void;
    variant?: ButtonVariants;
    size?: ButtonSizes;
}

