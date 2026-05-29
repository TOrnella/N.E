import { useEffect, useState } from "react";
import api from "../api/client";
import { PageHeader, DataTable } from "../components/Page";
import {
  validateServiceCode,
  validateServiceName,
  getValidationMessage,
} from "../api/validations";

export default function Services() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    ServiceCode: "",
    ServiceName: "",
    ServicePrice: "",
    ServiceDescription: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const load = () =>
    api.get("/services").then((r) => setItems(r.data));

  useEffect(() => {
    load();
  }, []);

  const validateField = (field, value) => {
    let isValid = true;
    switch (field) {
      case "ServiceCode":
        isValid = validateServiceCode(value);
        break;
      case "ServiceName":
        isValid = validateServiceName(value);
        break;
      case "ServicePrice":
        isValid = value && Number(value) > 0;
        break;
      case "ServiceDescription":
        isValid = true; // Optional field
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
      validateServiceCode(form.ServiceCode) &&
      validateServiceName(form.ServiceName) &&
      form.ServicePrice &&
      Number(form.ServicePrice) > 0
    );
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    // Validate all required fields
    const newErrors = {};
    ["ServiceCode", "ServiceName", "ServicePrice"].forEach((field) => {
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
      await api.post("/services", {
        ...form,
        ServicePrice: Number(form.ServicePrice),
      });
      setMsg("✓ Service added successfully!");
      setForm({
        ServiceCode: "",
        ServiceName: "",
        ServicePrice: "",
        ServiceDescription: "",
      });
      setTouched({});
      setErrors({});
      load();
    } catch (e) {
      setErr(e.response?.data?.message || "Failed to add service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Services"
        subtitle="Define the repair services and their prices."
      />
      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <form onSubmit={submit} className="card space-y-4">
          <h3 className="font-display text-xl font-extrabold">Add Service</h3>

          <div>
            <label className="label">Service Code</label>
            <input
              className={`input ${errors.ServiceCode ? "input-error" : ""}`}
              placeholder="e.g. SVC01"
              value={form.ServiceCode}
              onChange={(e) =>
                handleChange("ServiceCode", e.target.value)
              }
              onBlur={() => handleBlur("ServiceCode")}
            />
            {errors.ServiceCode && (
              <div className="error-text">{errors.ServiceCode}</div>
            )}
          </div>

          <div>
            <label className="label">Service Name</label>
            <input
              className={`input ${errors.ServiceName ? "input-error" : ""}`}
              placeholder="e.g. Engine Repair"
              value={form.ServiceName}
              onChange={(e) =>
                handleChange("ServiceName", e.target.value)
              }
              onBlur={() => handleBlur("ServiceName")}
            />
            {errors.ServiceName && (
              <div className="error-text">{errors.ServiceName}</div>
            )}
          </div>

          <div>
            <label className="label">Price (Rwf)</label>
            <input
              type="number"
              min="1"
              className={`input ${errors.ServicePrice ? "input-error" : ""}`}
              value={form.ServicePrice}
              onChange={(e) =>
                handleChange("ServicePrice", e.target.value)
              }
              onBlur={() => handleBlur("ServicePrice")}
            />
            {errors.ServicePrice && (
              <div className="error-text">{errors.ServicePrice}</div>
            )}
          </div>

          <div>
            <label className="label">Description (Optional)</label>
            <textarea
              className="input"
              rows="3"
              placeholder="Service details..."
              value={form.ServiceDescription}
              onChange={(e) =>
                setForm({
                  ...form,
                  ServiceDescription: e.target.value,
                })
              }
            />
          </div>

          {err && <div className="alert alert-error">{err}</div>}
          {msg && <div className="alert alert-success">{msg}</div>}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Adding..." : "Add Service"}
          </button>
        </form>

        <DataTable
          columns={[
            { key: "ServiceCode", label: "Code" },
            { key: "ServiceName", label: "Name" },
            {
              key: "ServicePrice",
              label: "Price (Rwf)",
              render: (r) => r.ServicePrice.toLocaleString(),
            },
            { key: "ServiceDescription", label: "Description" },
          ]}
          rows={items}
        />
      </div>
    </div>
  );
}