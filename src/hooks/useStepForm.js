import { useState } from "react";
import { validate } from "../utils/validation";

export function useStepForm(initial, stepRules) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState({});

  const total = stepRules.length;
  const isLast = step === total - 1;

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    const next =
      type === "checkbox" ? checked : type === "file" ? files[0] ?? null : value;
    setData((d) => ({ ...d, [name]: next }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const next = () => {
    const errs = validate(stepRules[step], data);
    setErrors(errs);
    if (Object.keys(errs).length) return false;
    if (!isLast) setStep((s) => s + 1);
    return true;
  };

  const back = () => {
    setErrors({});
    setStep((s) => Math.max(0, s - 1));
  };

  return { step, data, errors, handleChange, next, back, isLast };
}