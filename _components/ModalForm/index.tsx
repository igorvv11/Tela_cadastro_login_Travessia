"use client";
// import * as Yup from "yup";
import { useState } from "react";

import Image from "next/image";
import Button from "../Button";
import Facebook from "@/assets/images/facebook.png";
import Apple from "@/assets/images/apple.png";
import Google from "@/assets/images/google.png";
import Eye from "@/assets/images/eye.png";
import Close from "@/assets/images/close.png";

type ModalProps = {
  title: string;
  isLogin?: boolean;
  onClose?: () => void;
};

export default function Modal({ title, isLogin, onClose }: ModalProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50">
      <div className="bg-bgBtnSecondary p-6 rounded-4xl shadow-lg w-180 h-210 flex items-center justify-center flex-col relative">
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-5 cursor-pointer"
          >
            <Image src={Close} alt="close" width={28} height={28} />
          </button>
        )}

        <h1 className="mb-10 mt-24 text-6xl font-bold text-center  text-black">
          {title}
        </h1>
        <div className="w-103">
          <div>
            <label
              htmlFor={`${isLogin ? "email" : "signupEmail"}`}
              className="block text-[24px] font-medium text-gray-700 pt-4"
            >
              E-mail
            </label>
            <input
              type="text"
              id={`${isLogin ? "email" : "signupEmail"}`}
              name={`${isLogin ? "email" : "signupEmail"}`}
              className="mt-2 block w-full h-16 border-2  border-borderBtnSecondary  p-2 text-black text-[24px]  "
            />

            <label
              className="mt-4 text-[24px] block font-medium text-gray-700"
              htmlFor={`${isLogin ? "password" : "signupPassword"}`}
            >
              Senha
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id={`${isLogin ? "password" : "signupPassword"}`}
                name={`${isLogin ? "password" : "signupPassword"}`}
                className="mt-2 block w-full border-2 h-16 border-borderBtnSecondary p-2 text-black text-[24px] "
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <Image
                  src={Eye}
                  alt="Mostrar/Ocultar senha"
                  width={32}
                  height={32}
                />
              </button>
            </div>
          </div>

          {isLogin && (
            <a
              href="#"
              className="mt-2 block text-[24px] font-medium text-center mb-7 text-link hover:underline"
            >
              Esqueci minha senha
            </a>
          )}
          <div className="mt-14">
            <Button
              btnText={isLogin ? "Fazer login" : "Cadastrar"}
              link="#"
              variant="primary"
              modalIsOpen={true}
            />

            {!isLogin && (
              <div className="mt-4">
                <Button
                  btnText="Já possuo conta"
                  link="#"
                  variant="secondary"
                  modalIsOpen={true}
                />
              </div>
            )}
          </div>
          <p className="text-[24px] text-center mb-4 mt-10 text-black font-medium ">
            Ou acesso com
          </p>
          <div className="flex justify-center gap-5 mb-10">
            <a
              href="#"
              className="bg-bgNetwork  rounded-full w-30 h-20 flex justify-center items-center cursor-pointer"
            >
              <Image src={Facebook} alt="facebook" />
            </a>
            <a
              href="#"
              className="bg-bgNetwork  rounded-full w-30 h-20 flex justify-center items-center cursor-pointer"
            >
              <Image src={Apple} alt="apple" />
            </a>
            <a
              href="#"
              className="bg-bgNetwork  rounded-full w-30 h-20 flex justify-center items-center cursor-pointer"
            >
              <Image src={Google} alt="google" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// "use client";
// import { useFormik } from "formik";
// import { useState } from "react";
// import * as Yup from "yup";

// import Image from "next/image";
// import Button from "../Button";
// import Facebook from "@/assets/images/facebook.png";
// import Apple from "@/assets/images/apple.png";
// import Google from "@/assets/images/google.png";
// import Eye from "@/assets/images/eye.png";
// import Close from "@/assets/images/close.png";

// type ModalProps = {
//   title: string;
//   isLogin?: boolean;
//   onClose?: () => void;
// };

// const loginValidationSchema = Yup.object({
//   email: Yup.string()
//     .email("O formato do e-mail é inválido.")
//     .required("O campo de e-mail é obrigatório."),
//   password: Yup.string().required("O campo de senha é obrigatório."),
// });

// const signupValidationSchema = Yup.object({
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

// export default function Modal({ title, isLogin, onClose }: ModalProps) {
//   const [showPassword, setShowPassword] = useState(false);

//   const formik = useFormik({
//     initialValues: {
//       email: "",
//       password: "",
//     },
//     validationSchema: isLogin ? loginValidationSchema : signupValidationSchema,
//     onSubmit: (values) => {},
//   });

//   const handleSubmitWithAlerts = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();
//     const errors = await formik.validateForm();
//     const errorMessages = Object.values(errors);

//     if (errorMessages.length > 0) {
//       alert(
//         "Por favor, corrija os seguintes erros:\n\n" + errorMessages.join("\n")
//       );
//     } else {
//       // Se não houver erros, você pode prosseguir com o envio
//       alert(JSON.stringify(formik.values, null, 2));
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50">
//       <div className="bg-bgBtnSecondary p-6 rounded-4xl shadow-lg w-180 h-210 flex items-center justify-center flex-col relative">
//         {onClose && (
//           <button
//             onClick={onClose}
//             className="absolute top-6 right-6 p-5 cursor-pointer"
//           >
//             <Image src={Close} alt="close" width={28} height={28} />
//           </button>
//         )}

//         <h1 className="mb-10 mt-24 text-6xl font-bold text-center  text-black">
//           {title}
//         </h1>
//         <div className="w-103">
//           <form onSubmit={handleSubmitWithAlerts}>
//             <label
//               htmlFor="email"
//               className="block text-[24px] font-medium text-gray-700 pt-4"
//             >
//               E-mail
//             </label>
//             <input
//               type="text"
//               id="email"
//               className={`mt-2 block w-full h-16 border-2 p-2 text-black text-[24px] ${
//                 formik.touched.email && formik.errors.email
//                   ? "border-red-500"
//                   : "border-borderBtnSecondary"
//               }`}
//               {...formik.getFieldProps("email")}
//             />

//             <label
//               className="mt-4 text-[24px] block font-medium text-gray-700"
//               htmlFor="password"
//             >
//               Senha
//             </label>
//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 id="password"
//                 className={`mt-2 block w-full border-2 h-16 p-2 text-black text-[24px] ${
//                   formik.touched.password && formik.errors.password
//                     ? "border-red-500"
//                     : "border-borderBtnSecondary"
//                 }`}
//                 {...formik.getFieldProps("password")}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute inset-y-0 right-0 pr-3 flex items-center"
//               >
//                 <Image
//                   src={Eye}
//                   alt="Mostrar/Ocultar senha"
//                   width={32}
//                   height={32}
//                 />
//               </button>
//             </div>

//             {isLogin && (
//               <a
//                 href="#"
//                 className="mt-2 block text-[24px] font-medium text-center mb-7 text-link hover:underline"
//               >
//                 Esqueci minha senha
//               </a>
//             )}
//             <div className="mt-14">
//               <button type="submit" className="w-full">
//                 <Button
//                   btnText={isLogin ? "Fazer login" : "Cadastrar"}
//                   variant="primary"
//                   modalIsOpen={true}
//                   link="#"
//                 />
//               </button>

//               {!isLogin && (
//                 <div className="mt-4">
//                   <Button
//                     btnText="Já possuo conta"
//                     link="#"
//                     variant="secondary"
//                     modalIsOpen={true}
//                   />
//                 </div>
//               )}
//             </div>
//           </form>
//           <p className="text-[24px] text-center mb-4 mt-10 text-black font-medium ">
//             Ou acesso com
//           </p>
//           <div className="flex justify-center gap-5 mb-10">
//             <a
//               href="#"
//               className="bg-bgNetwork  rounded-full w-30 h-20 flex justify-center items-center cursor-pointer"
//             >
//               <Image src={Facebook} alt="facebook" />
//             </a>
//             <a
//               href="#"
//               className="bg-bgNetwork  rounded-full w-30 h-20 flex justify-center items-center cursor-pointer"
//             >
//               <Image src={Apple} alt="apple" />
//             </a>
//             <a
//               href="#"
//               className="bg-bgNetwork  rounded-full w-30 h-20 flex justify-center items-center cursor-pointer"
//             >
//               <Image src={Google} alt="google" />
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
