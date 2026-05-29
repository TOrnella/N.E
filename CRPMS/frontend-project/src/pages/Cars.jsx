import { useEffect, useState } from "react";
import api from "../api/client";
import { PageHeader, DataTable } from "../components/Page";
import {
  validatePlateNumber,
  validateCarType,
  validateModel,
  validatePhoneNumber,
  validateMechanicName,
  getValidationMessage,
} from "../api/validations";

const currentYear = new Date().getFullYear();

export default function Cars() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    PlateNumber: "",
    Type: "",
    Model: "",
    ManufacturingYear: "",
    DriverPhone: "",
    MechanicName: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const load = () =>
    api.get("/cars").then((r) => setItems(r.data));

  useEffect(() => {
    load();
  }, []);

  const validateField = (field, value) => {
    let isValid = true;
    switch (field) {
      case "PlateNumber":
        isValid = validatePlateNumber(value);
        break;
      case "Type":
        isValid = validateCarType(value);
        break;
      case "Model":
        isValid = validateModel(value);
        break;
      case "ManufacturingYear":
        isValid = value && value >= 1950 && value <= currentYear ;
        break;
      case "DriverPhone":
        isValid = validatePhoneNumber(value);
        break;
      case "MechanicName":
        isValid = validateMechanicName(value);
        break;
      default:
        isValid = !!value;
    }
    return isValid;
  };

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    if (touched[field]) {
      const isValid = validateField(field, value);
      setErrors({
        ...errors,
        [field]: !isValid ? getValidationMessage(field, isValid) : "",
      });
    }
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    const isValid = validateField(field, form[field]);
    setErrors({
      ...errors,
      [field]: !isValid ? getValidationMessage(field, isValid) : "",
    });
  };

  const isFormValid = () => {
    return (
      validatePlateNumber(form.PlateNumber) &&
      validateCarType(form.Type) &&
      validateModel(form.Model) &&
      form.ManufacturingYear &&
      form.ManufacturingYear >= 1950 &&
      form.ManufacturingYear <= currentYear  &&
      validatePhoneNumber(form.DriverPhone) &&
      validateMechanicName(form.MechanicName)
    );
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    // Validate all fields
    const newErrors = {};
    Object.keys(form).forEach((field) => {
      const isValid = validateField(field, form[field]);
      if (!isValid) {
        newErrors[field] = getValidationMessage(field, isValid);
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await api.post("/cars", form);
      setMsg("✓ Car registered successfully!");
      setForm({
        PlateNumber: "",
        Type: "",
        Model: "",
        ManufacturingYear: "",
        DriverPhone: "",
        MechanicName: "",
      });
      setTouched({});
      setErrors({});
      load();
    } catch (e) {
      setErr(e.response?.data?.message || "Failed to register car");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Cars"
        subtitle="Register cars brought in for repair."
      />
      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <form onSubmit={submit} className="card space-y-4">
          <h3 className="font-display text-xl font-extrabold">Add Car</h3>

          <div>
            <label className="label">Plate Number</label>
            <input
              className={`input ${errors.PlateNumber ? "input-error" : ""}`}
              placeholder="e.g. RAB 123 A"
              value={form.PlateNumber}
              onChange={(e) =>
                handleChange("PlateNumber", e.target.value)
              }
              onBlur={() => handleBlur("PlateNumber")}
            />
            {errors.PlateNumber && (
              <div className="text-sm text-rust">{errors.PlateNumber}</div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Type</label>
              <input
                className={`input ${errors.Type ? "input-error" : ""}`}
                placeholder="e.g. Sedan"
                value={form.Type}
                onChange={(e) => handleChange("Type", e.target.value)}
                onBlur={() => handleBlur("Type")}
              />
              {errors.Type && (
                <div className="error-text text-rust">{errors.Type}</div>
              )}
            </div>
            <div>
              <label className="label">Model</label>
              <input
                className={`input ${errors.Model ? "input-error" : ""}`}
                placeholder="e.g. Corolla"
                value={form.Model}
                onChange={(e) => handleChange("Model", e.target.value)}
                onBlur={() => handleBlur("Model")}
              />
              {errors.Model && (
                <div className="error-text">{errors.Model}</div>
              )}
            </div>
          </div>

          <div>
            <label className="label">Manufacturing Year</label>
            <input
              type="number"
              min="1950"
              max={currentYear}
              className={`input ${errors.ManufacturingYear ? "input-error" : ""}`}
              value={form.ManufacturingYear}
              onChange={(e) =>
                handleChange("ManufacturingYear", e.target.value)
              }
              onBlur={() => handleBlur("ManufacturingYear")}
            />
            {errors.ManufacturingYear && (
              <div className="error-text">{errors.ManufacturingYear}</div>
            )}
          </div>

          <div>
            <label className="label">Driver Phone</label>
            <input
              className={`input ${errors.DriverPhone ? "input-error" : ""}`}
              placeholder="e.g. +250788123456"
              value={form.DriverPhone}
              onChange={(e) =>
                handleChange("DriverPhone", e.target.value)
              }
              onBlur={() => handleBlur("DriverPhone")}
            />
            {errors.DriverPhone && (
              <div className="error-text">{errors.DriverPhone}</div>
            )}
          </div>

          <div>
            <label className="label">Mechanic Name</label>
            <input
              className={`input ${errors.MechanicName ? "input-error" : ""}`}
              placeholder="e.g. John Doe"
              value={form.MechanicName}
              onChange={(e) =>
                handleChange("MechanicName", e.target.value)
              }
              onBlur={() => handleBlur("MechanicName")}
            />
            {errors.MechanicName && (
              <div className="error-text">{errors.MechanicName}</div>
            )}
          </div>

          {err && <div className="alert alert-error bg-rust/10 text-rust">{err}</div>}
          {msg && <div className="alert alert-success bg-emerald-500/10 text-emerald-700">{msg}</div>}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Registering..." : "Register Car"}
          </button>
        </form>

        <DataTable
          columns={[
            { key: "PlateNumber", label: "Plate" },
            { key: "Type", label: "Type" },
            { key: "Model", label: "Model" },
            { key: "ManufacturingYear", label: "Year" },
            { key: "DriverPhone", label: "Driver Phone" },
            { key: "MechanicName", label: "Mechanic" },
          ]}
          rows={items}
        />
      </div>
    </div>
  );
}