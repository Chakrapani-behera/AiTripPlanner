import { ReactNode } from "react";
export type MessageProps = {
   message: string;
};

export type ButtonProps = {
   children: ReactNode;
   type?: "button" | "submit" | "reset";
   onClick?: (
      e: React.MouseEvent<HTMLButtonElement>
   ) => void;
   className?: string;
   variants?: "primary" | "secondary";
   disabled?: boolean;
};

export type InputProps = {
   name: string;
   value: string;
   onChange: (
      e: React.ChangeEvent<HTMLInputElement>
   ) => void;
   onFocus?:(e:React.FocusEvent<HTMLInputElement>)=>void;
   onBlur?:(e:React.FocusEvent<HTMLInputElement>)=>void;
   type?: string;
};

export type NavLinkProps = {
   className?: string;
   onItemClick?: () => void;
};

export type MenuInsiderProps = {
   isOpen: boolean;
   onClose: () => void;
};