import Link from "next/link";

type Props = {
  btnText: string;
  link: string;
  modalIsOpen?: boolean;
  variant?: "primary" | "secondary";
  onClick?: () => void;
};

export default function Button({
  btnText,
  link,
  variant = "primary",
  modalIsOpen,
  onClick,
}: Props) {
  return (
    <Link
      onClick={onClick}
      href={link}
      className={`${
        variant === "primary"
          ? "bg-bgBtnPrimary border-2 border-borderBtnPrimary"
          : "bg-bgBtnSecondary border-2  border-borderBtnSecondary"
      }
      ${modalIsOpen ? " text-[32px] p-20" : ""}
            flex w-full itens-center justify-center py-2 px-4 rounded-full text-sm cursor-pointer focus:outline-none focus:shadow-outline text-black`}
    >
      {btnText}
    </Link>
  );
}
