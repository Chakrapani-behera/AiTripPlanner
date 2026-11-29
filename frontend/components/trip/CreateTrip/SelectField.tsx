type Option = {
  label: string;
  value: string;
};

type Props = {
  value: string;
  options: readonly string[] | Option[];
  onChange: (value: string) => void;
  className?: string;
};

const SelectField = ({
  value,
  options,
  onChange,
  className = "",
}: Props) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`border rounded-md p-2 ${className}`}
    >
      {options.map((option) => {
        const item =
          typeof option === "string"
            ? { label: option, value: option }
            : option;

        return (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        );
      })}
    </select>
  );
};

export default SelectField;