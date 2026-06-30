function FormInput({ label, ...props }) {
  return (
    <label className="block mb-4">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200" {...props} />
    </label>
  );
}

export default FormInput;
