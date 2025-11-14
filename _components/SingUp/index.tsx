"use client";

import Modal from "../ModalForm";

import { useFormik } from "formik";
import * as Yup from "yup";

// const validationSchema = Yup.object({
//   email: Yup.string()
//     .email("O formato do e-mail é inválido.")
//     .required("O campo de e-mail é obrigatório."),
//   password: Yup.string()
//     .required("O campo de senha é obrigatório.")
//     .min(8, "A senha deve ter no mínimo 8 caracteres.")
//     .matches(/(?=.*[0-9])/, "A senha deve conter pelo menos um número.")
//     .matches(
//       /(?=.*[!@#$%^&*])/,
//       "A senha deve conter pelo menos um caractere especial (!@#$%^&*)."
//     ),
// });

type Props = {
  onClose: () => void;
};

export default function Singup({ onClose }: Props) {
  return <Modal title="Crie seu cadastro" isLogin={false} onClose={onClose} />;
}
