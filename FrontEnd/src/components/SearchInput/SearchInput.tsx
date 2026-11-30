import {
  MagnifyingGlassIcon,
  XCircleIcon
} from "@phosphor-icons/react";
import { SearchInputContainer } from "./SearchInput.styles.ts";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  className?: string;
}

const SearchInput = ({
  value,
  onChange,
  placeholder,
  ariaLabel,
  className,
}: SearchInputProps) => (
  <SearchInputContainer className={className}>
    <MagnifyingGlassIcon aria-hidden="true" />
    <input
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
    />
    {value && (
      <button
        type="button"
        onClick={() => onChange("")}
        aria-label="Limpiar búsqueda"
      >
        <XCircleIcon aria-hidden="true" />
      </button>
    )}
  </SearchInputContainer>
);

export default SearchInput;
