import { ChangeEvent, useState } from 'react';
import styles from './Input.module.css';
import Info from '@/components/Info/Info';
import clsx from 'clsx'; // npm i clsx si no lo tenés

interface TextInputProps {
  value: string | number;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  info?: boolean;
  infoText?: string;
}

export default function TextInput({
  value,
  onChange,
  type = 'text',
  placeholder,
  info,
  infoText = 'Información no disponible',
}: TextInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={clsx(styles.inputContainer, {
        [styles.focused]: focused,
      })}
    >
      <input
        className={styles.input}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {info && <Info text={infoText} width={30} height={30} />}
    </div>

  );
}
