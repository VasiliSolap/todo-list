// Label + text input pair used by the add form and the edit form.
// Extra props (maxLength, required, aria-*) are passed to the input.
function TextInputWithLabel({
  elementId,
  labelText,
  onChange,
  ref,
  value,
  labelClassName,
  ...inputProps
}) {
  return (
    <>
      <label htmlFor={elementId} className={labelClassName}>
        {labelText}
      </label>
      <input
        type="text"
        id={elementId}
        ref={ref}
        value={value}
        onChange={onChange}
        {...inputProps}
      />
    </>
  );
}

export default TextInputWithLabel;
