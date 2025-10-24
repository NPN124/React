function Input(props) {
  return (
    <input
      className="border-slate-300 outline-slate-400 px-4 py-2"
      type="text"
      placeholder={props.placeholder}
      value={props.value}
      onChange={props.onChange}
    />
  );
}

export default Input;
