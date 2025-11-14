import Modal from "../ModalForm";

type Props = {
  onClose: () => void;
};

export default function Login({ onClose }: Props) {
  return <Modal title="Bem vindo!" isLogin={true} onClose={onClose} />;
}
