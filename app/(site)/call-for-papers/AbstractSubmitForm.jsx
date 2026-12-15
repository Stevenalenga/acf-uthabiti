"use client";

import { useMemo, useState } from "react";
import { CheckCircle, FileText, Plus, Trash2, Upload } from "lucide-react";
import FormInput from "@/components/registration/FormInput";
import FormSelect from "@/components/registration/FormSelect";
import FormTextarea from "@/components/registration/FormTextarea";
import FormSection from "@/components/registration/FormSection";
import CountryCombobox from "@/components/registration/CountryCombobox";
import { useToast } from "@/components/ui/ToastProvider";
import {
  CFP_ABSTRACT_THEMES,
  CFP_ABSTRACT_TYPES,
  CFP_FOCUS_AREAS,
  CFP_LANGUAGES,
  CFP_MAX_WORDS,
  CFP_MIN_WORDS,
  CFP_STAKEHOLDERS,
  abstractSubThemesFor,
  wordCount,
} from "@/lib/cfpConstants";
import { errorClass, helperClass, labelClass } from "@/components/registration/formStyles";

const EMPTY_AUTHOR = {
  fullName: "",
  organization: "",
  email: "",
  country: "",
};

const EMPTY = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  organization: "",
  jobTitle: "",
  stakeholderType: "",
  abstractTitle: "",
  presentationFormat: "",
  language: "English",
  theme: "",
  subTheme: "",
  secondaryTheme: "",
  twoGenerations: false,
  indigenousCare: false,
  abstractText: "",
  keywords: "",
};

function optionList(values, placeholder) {
  return [{ value: "", label: placeholder }, ...values.map((value) => ({ value, label: value }))];
}

export default function AbstractSubmitForm() {
  const { showToast } = useToast();
  const [form, setForm] = useState(EMPTY);
  const [authors, setAuthors] = useState([{ ...EMPTY_AUTHOR }]);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const words = useMemo(() => wordCount(form.abstractText), [form.abstractText]);
  const subThemes = useMemo(() => abstractSubThemesFor(form.theme), [form.theme]);
  const secondaryThemes = CFP_ABSTRACT_THEMES.filter((theme) => theme !== form.theme);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: type === "checkbox" ? checked : value };
      if (name === "theme") {
        next.subTheme = "";
        if (next.secondaryTheme === value) next.secondaryTheme = "";
      }
      return next;
    });
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const updateAuthor = (index, field, value) => {
    setAuthors((prev) =>
      prev.map((author, i) => (i === index ? { ...author, [field]: value } : author)),
    );
    setErrors((prev) => ({ ...prev, authors: null }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Corresponding author name is required";
    if (!form.email.trim() || !form.email.includes("@")) next.email = "A valid email is required";
    if (!form.country.trim()) next.country = "Country is required";
    if (!form.organization.trim()) next.organization = "Institution is required";
    if (!form.stakeholderType) next.stakeholderType = "Please select your organisation type";
    if (!form.abstractTitle.trim()) next.abstractTitle = "Abstract title is required";
    if (!form.presentationFormat) next.presentationFormat = "Select a submission type";
    if (!form.language) next.language = "Select the abstract language";
    if (!form.theme) next.theme = "Please select a primary theme";
    if (!form.subTheme) next.subTheme = "Please select a sub-theme";
    if (words < CFP_MIN_WORDS || words > CFP_MAX_WORDS) {
      next.abstractText = `Enter ${CFP_MIN_WORDS}–${CFP_MAX_WORDS} words (currently ${words})`;
    }
    if (!form.keywords.trim()) next.keywords = "Add three to five keywords";
    const namedAuthors = authors.filter((author) => author.fullName.trim());
    if (!namedAuthors.length) next.authors = "Add at least the corresponding author";
    if (file && file.size > 8 * 1024 * 1024) next.file = "File must be 8MB or smaller";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast({ message: "Please complete the highlighted fields.", type: "error" });
      return;
    }

    const payload = new FormData();
    payload.append("kind", "abstract");
    Object.entries(form).forEach(([key, value]) => {
      payload.append(key, typeof value === "boolean" ? String(value) : value);
    });
    payload.append(
      "authors",
      JSON.stringify(authors.filter((author) => author.fullName.trim())),
    );
    if (file) payload.append("file", file);

    try {
      setLoading(true);
      const res = await fetch("/api/cfp/submit", { method: "POST", body: payload });
      const data = await res.json();
      if (!res.ok) {
        showToast({ message: data.error || "Submission failed", type: "error" });
        return;
      }
      setResult(data);
      setForm(EMPTY);
      setAuthors([{ ...EMPTY_AUTHOR }]);
      setFile(null);
      showToast({
        message: "Abstract received. Check your email for the acknowledgement.",
        type: "success",
      });
    } catch {
      showToast({ message: "Network error. Please try again.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
        <h2 className="mt-4 text-2xl font-semibold text-gray-900">Abstract received</h2>
        <p className="mt-2 text-gray-700">
          Your submission reference is{" "}
          <span className="font-mono font-semibold text-[#E5553C]">{result.reference}</span>
        </p>
        <p className="mt-3 text-sm text-gray-600">
          An acknowledgement has been sent to the corresponding author. Quote this reference in any follow-up.
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-6 rounded-lg bg-[#E5553C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d14b34]"
        >
          Submit another abstract
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <FormSection
        title="Corresponding author"
        description="The person the Secretariat should contact about this abstract."
      >
        <FormInput label="Full name *" name="fullName" value={form.fullName} onChange={onChange} error={errors.fullName} />
        <FormInput label="Email *" name="email" type="email" value={form.email} onChange={onChange} error={errors.email} />
        <FormInput label="Phone" name="phone" value={form.phone} onChange={onChange} helper="Include country code" />
        <CountryCombobox label="Country *" name="country" value={form.country} onChange={onChange} error={errors.country} />
        <FormInput
          label="Institution / affiliation *"
          name="organization"
          value={form.organization}
          onChange={onChange}
          error={errors.organization}
          span
        />
        <FormInput label="Job title / role" name="jobTitle" value={form.jobTitle} onChange={onChange} />
        <FormSelect
          label="Organisation type *"
          name="stakeholderType"
          value={form.stakeholderType}
          onChange={onChange}
          options={optionList(CFP_STAKEHOLDERS, "Select type")}
          error={errors.stakeholderType}
          span
        />
      </FormSection>

      <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-6">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Authors</h2>
            <p className="mt-1 text-sm text-gray-600">
              List all authors with names and institutional affiliations. Include the corresponding author first.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAuthors((prev) => [...prev, { ...EMPTY_AUTHOR }])}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5553C] px-3 py-2 text-sm font-semibold text-[#E5553C] hover:bg-[#FFF1ED]"
          >
            <Plus className="h-4 w-4" />
            Add author
          </button>
        </div>
        {errors.authors && <p className={`${errorClass} mb-3`}>{errors.authors}</p>}
        <div className="space-y-6">
          {authors.map((author, index) => (
            <div key={index} className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-800">
                  {index === 0 ? "Corresponding author" : `Author ${index + 1}`}
                </p>
                {authors.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setAuthors((prev) => prev.filter((_, i) => i !== index))}
                    className="inline-flex items-center gap-1 text-sm text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormInput
                  label="Full name *"
                  name={`author-name-${index}`}
                  value={author.fullName}
                  onChange={(e) => updateAuthor(index, "fullName", e.target.value)}
                />
                <FormInput
                  label="Institutional affiliation"
                  name={`author-org-${index}`}
                  value={author.organization}
                  onChange={(e) => updateAuthor(index, "organization", e.target.value)}
                />
                <FormInput
                  label="Email"
                  name={`author-email-${index}`}
                  type="email"
                  value={author.email}
                  onChange={(e) => updateAuthor(index, "email", e.target.value)}
                />
                <FormInput
                  label="Country"
                  name={`author-country-${index}`}
                  value={author.country}
                  onChange={(e) => updateAuthor(index, "country", e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <FormSection
        title="Abstract details"
        description="Abstracts may be submitted in English or French and must not exceed 300 words."
      >
        <FormInput
          label="Abstract title *"
          name="abstractTitle"
          value={form.abstractTitle}
          onChange={onChange}
          error={errors.abstractTitle}
          span
        />
        <FormSelect
          label="Submission type *"
          name="presentationFormat"
          value={form.presentationFormat}
          onChange={onChange}
          options={optionList(CFP_ABSTRACT_TYPES, "Select type")}
          error={errors.presentationFormat}
        />
        <FormSelect
          label="Language *"
          name="language"
          value={form.language}
          onChange={onChange}
          options={optionList(CFP_LANGUAGES, "Select language")}
          error={errors.language}
        />
        <FormSelect
          label="Primary theme *"
          name="theme"
          value={form.theme}
          onChange={onChange}
          options={optionList(CFP_ABSTRACT_THEMES, "Select a theme")}
          error={errors.theme}
          span
        />
        <FormSelect
          label="Sub-theme *"
          name="subTheme"
          value={form.subTheme}
          onChange={onChange}
          options={optionList(subThemes, form.theme ? "Select a sub-theme" : "Select a theme first")}
          error={errors.subTheme}
          span
        />
        <FormSelect
          label="Secondary theme"
          name="secondaryTheme"
          value={form.secondaryTheme}
          onChange={onChange}
          options={optionList(secondaryThemes, "Optional")}
          helper="Optional. The Programme Committee may also review relevant themes not listed here."
          span
        />
        <div className="md:col-span-2 space-y-3">
          <p className={labelClass}>Special focus (optional)</p>
          {CFP_FOCUS_AREAS.map((area) => (
            <label key={area.id} className="flex items-start gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                name={area.id}
                checked={Boolean(form[area.id])}
                onChange={onChange}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-[#E5553C]"
              />
              <span>
                <span className="font-medium">{area.label}.</span> {area.text}
              </span>
            </label>
          ))}
        </div>
        <FormInput
          label="Keywords *"
          name="keywords"
          value={form.keywords}
          onChange={onChange}
          error={errors.keywords}
          helper="Three to five keywords, separated by commas."
          span
        />
        <FormTextarea
          label={`Abstract * (${words} / ${CFP_MIN_WORDS}–${CFP_MAX_WORDS} words)`}
          name="abstractText"
          value={form.abstractText}
          onChange={onChange}
          error={errors.abstractText}
          helper="Include background and objective, methods or approach, key findings or proposition, and relevance to financing and policy."
          rows={10}
          span
        />
      </FormSection>

      <FormSection title="Supporting document" description="Optional. PDF, DOC or DOCX, up to 8MB.">
        <div className="md:col-span-2">
          <label htmlFor="cfp-file" className={labelClass}>
            Upload abstract document
          </label>
          <p className={helperClass}>Optional attachment in addition to this form.</p>
          <label
            htmlFor="cfp-file"
            className="mt-1 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 hover:border-orange-400"
          >
            <Upload className="h-5 w-5 text-[#E5553C]" />
            <span>{file ? file.name : "Choose file"}</span>
          </label>
          <input
            id="cfp-file"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="sr-only"
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
              setErrors((prev) => ({ ...prev, file: null }));
            }}
          />
          {errors.file && <p className={errorClass}>{errors.file}</p>}
        </div>
      </FormSection>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-gray-500">
          Each author may submit up to two abstracts as presenting author. By submitting you confirm the information is accurate.
        </p>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E5553C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#d14b34] disabled:opacity-60"
        >
          <FileText className="h-4 w-4" />
          {loading ? "Submitting…" : "Submit abstract"}
        </button>
      </div>
    </form>
  );
}
