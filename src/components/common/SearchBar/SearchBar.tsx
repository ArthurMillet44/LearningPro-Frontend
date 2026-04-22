import { useEffect, useState } from "react";
import type { FC } from "react";
import { Search } from "lucide-react";
import styles from "./SearchBar.module.css";
import useDelayedValue from "../../../hooks/useDelayedValue";

interface SearchBarProps {
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  className?: string;
  ariaLabel?: string;
}

const SearchBar: FC<SearchBarProps> = ({
  onChange,
  onSubmit,
  placeholder = "Rechercher…",
  debounceMs = 300,
  className = "",
  ariaLabel = "Recherche",
}) => {
  const [inputValue, setInputValue] = useState("");

  const delayedValue = useDelayedValue(inputValue, debounceMs);

  useEffect(() => {
    onChange?.(delayedValue);
  }, [delayedValue, onChange]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSubmit?.(inputValue);
    }
  };

  return (
    <div className={`${styles.wrapper}${className ? ` ${className}` : ""}`}>
      <Search className={styles.icon} size={16} />
      <input
        aria-label={ariaLabel}
        className={styles.input}
        type="text"
        placeholder={placeholder}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};

export default SearchBar;
