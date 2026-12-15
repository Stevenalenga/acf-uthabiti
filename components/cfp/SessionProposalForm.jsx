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
  CFP_AUTHOR_ROLES,
  CFP_CONFIRMATION,
  CFP_DURATIONS,
  CFP_FOCUS_AREAS,
  CFP_FORMATS,
  CFP_GENDERS,
  CFP_LANGUAGES,
  CFP_MAX_WORDS,
  CFP_MIN_WORDS,
  CFP_STAKEHOLDERS,
  CFP_THEMES,
  CFP_TIMINGS,
  subThemesFor,
  wordCount,
} from "@/lib/cfpConstants";
import { errorClass, helperClass, labelClass } from "@/components/registration/formStyles";

const EMPTY_AUTHOR = {
  fullName: "",
  role: "",
  organization: "",
  email: "",
  country: "",
  gender: "",
  sector: "",
  confirmation: "",
};

const EMPTY = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  organization: "",
  jobTitle: "",
  coOrganisers: "",
  stakeholderType: "",
  abstractTitle: "",
  presentationFormat: "",
  duration: "",
  language: "English",
  preferredTiming: "",
  theme: "",
  subTheme: "",
  twoGenerations: false,
  indigenousCare: false,
  abstractText: "",
  sessionDesign: "",
  expectedOutcomes: "",
  targetAudience: "",
  learningObjectives: "",
  materials: "",
  feeConfirmed: false,
};

function optionList(values, placeholder) {
  return [{ value: "", label: placeholder }, ...values.map((value) => ({ value, label: value }))];
}

export default function SessionProposalForm() {
  const { showToast } = useToast();
  const [form, setForm] = useState(EMPTY);
  const [authors, setAuthors] = useState([{ ...EMPTY_AUTHOR, role: "Contact person" }]);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const words = useMemo(() => wordCount(form.abstractText), [form.abstractText]);
  const subThemes = useMemo(() => subThemesFor(form.theme), [form.theme]);
  const isCapacity = form.presentationFormat === "Capacity Building Session";

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: type === "checkbox" ? checked : value };
      if (name === "theme") next.subTheme = "";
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

  const addAuthor = () => {
    setAuthors((prev) => [...prev, { ...EMPTY_AUTHOR }]);
  };

  const removeAuthor = (index) => {
    setAuthors((prev) => (prev.length === 1 ? prev : prev.filter((_, i) => i !== index)));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Contact person name is required";
    if (!form.email.trim() || !form.email.includes("@")) next.email = "A valid email is required";
    if (!form.country.trim()) next.country = "Country is required";
    if (!form.organization.trim()) next.organization = "Lead organisation is required";
    if (!form.stakeholderType) next.stakeholderType = "Please select the lead organisation type";
    if (!form.abstractTitle.trim()) next.abstractTitle = "Session title is required";
    if (!form.presentationFormat) next.presentationFormat = "Select a session format";
    if (!form.duration) next.duration = "Select a preferred duration";
    if (!form.language) next.language = "Select the proposal language";
    if (!form.preferredTiming) next.preferredTiming = "Select preferred timing";
    if (!form.theme) next.theme = "Please select a primary theme";
    if (!form.subTheme) next.subTheme = "Please select a sub-theme";
    if (words < CFP_MIN_WORDS || words > CFP_MAX_WORDS) {
      next.abstractText = `Enter ${CFP_MIN_WORDS}–${CFP_MAX_WORDS} words (currently ${words})`;
    }
    if (!form.sessionDesign.trim()) next.sessionDesign = "Describe the session design";
    if (!form.expectedOutcomes.trim()) next.expectedOutcomes = "List expected outcomes";
    if (isCapacity) {
      if (!form.targetAudience.trim()) next.targetAudience = "Describe the target audience";
      if (!form.learningObjectives.trim()) next.learningObjectives = "List learning objectives";
    }
    const namedAuthors = authors.filter((author) => author.fullName.trim());
    if (!namedAuthors.length) next.authors = "Add at least one author, speaker or facilitator";
    if (!form.feeConfirmed) next.feeConfirmed = "Please confirm the proposal fee";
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
    payload.append("kind", "session");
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
      setAuthors([{ ...EMPTY_AUTHOR, role: "Contact person" }]);
      setFile(null);
      showToast({
        message: "Proposal received. Check your email for the acknowledgement.",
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
        <h2 className="mt-4 text-2xl font-semibold text-gray-900">Proposal received</h2>
        <p className="mt-2 text-gray-700">
          Your submission reference is{" "}
          <span className="font-mono font-semibold text-[#E5553C]">{result.reference}</span>
        </p>
        <p className="mt-3 text-sm text-gray-600">
          An acknowledgement has been sent to the contact email. Quote this reference in any follow-up.
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-6 rounded-lg bg-[#E5553C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d14b34]"
        >
          Submit another proposal
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <FormSection
        title="Contact person"
        description="The person the Secretariat should reach about this proposal."
      >
        <FormInput label="Full name *" name="fullName" value={form.fullName} onChange={onChange} error={errors.fullName} />
        <FormInput label="Email *" name="email" type="email" value={form.email} onChange={onChange} error={errors.email} />
        <FormInput label="Phone" name="phone" value={form.phone} onChange={onChange} helper="Include country code" />
        <CountryCombobox label="Country *" name="country" value={form.country} onChange={onChange} error={errors.country} />
        <FormInput label="Job title / role" name="jobTitle" value={form.jobTitle} onChange={onChange} />
      </FormSection>

      <FormSection
        title="Lead organisation"
        description="Joint proposals from several organisations are encouraged."
      >
        <FormInput
          label="Lead organisation *"
          name="organization"
          value={form.organization}
          onChange={onChange}
          error={errors.organization}
          span
        />
        <FormSelect
          label="Lead organisation type *"
          name="stakeholderType"
          value={form.stakeholderType}
          onChange={onChange}
          options={optionList(CFP_STAKEHOLDERS, "Select type")}
          error={errors.stakeholderType}
          span
        />
        <FormTextarea
          label="Co-organisers"
          name="coOrganisers"
          value={form.coOrganisers}
          onChange={onChange}
          helper="List partner organisations, one per line if possible."
          rows={3}
          span
        />
      </FormSection>

      <FormSection
        title="Session details"
        description="Proposals must be in English or French. Sessions last 90 to 120 minutes."
      >
        <FormInput
          label="Session title *"
          name="abstractTitle"
          value={form.abstractTitle}
          onChange={onChange}
          error={errors.abstractTitle}
          span
        />
        <FormSelect
          label="Session format *"
          name="presentationFormat"
          value={form.presentationFormat}
          onChange={onChange}
          options={optionList(CFP_FORMATS, "Select format")}
          error={errors.presentationFormat}
        />
        <FormSelect
          label="Preferred duration *"
          name="duration"
          value={form.duration}
          onChange={onChange}
          options={optionList(CFP_DURATIONS, "Select duration")}
          error={errors.duration}
        />
        <FormSelect
          label="Proposal language *"
          name="language"
          value={form.language}
          onChange={onChange}
          options={optionList(CFP_LANGUAGES, "Select language")}
          error={errors.language}
        />
        <FormSelect
          label="Preferred timing *"
          name="preferredTiming"
          value={form.preferredTiming}
          onChange={onChange}
          options={optionList(CFP_TIMINGS, "Select timing")}
          error={errors.preferredTiming}
          helper="Including any pre-event or post-event request."
        />
      </FormSection>

      <FormSection
        title="Theme and sub-theme"
        description="Select one primary theme, then the sub-theme your session addresses. Sessions should show a clear link to financing."
      >
        <FormSelect
          label="Primary theme *"
          name="theme"
          value={form.theme}
          onChange={onChange}
          options={optionList(CFP_THEMES, "Select a theme")}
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
        <div className="md:col-span-2 space-y-3">
          <p className={labelClass}>Also addresses (optional)</p>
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
      </FormSection>

      <div className="md:col-span-2 rounded-xl border border-gray-200 bg-gray-50/50 p-6">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Authors</h2>
            <p className="mt-1 text-sm text-gray-600">
              Add proposed speakers, facilitators and moderators. Include confirmation status and note gender, regional and sector balance.
            </p>
          </div>
          <button
            type="button"
            onClick={addAuthor}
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
                <p className="text-sm font-semibold text-gray-800">Author {index + 1}</p>
                {authors.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeAuthor(index)}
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
                <FormSelect
                  label="Role"
                  name={`author-role-${index}`}
                  value={author.role}
                  onChange={(e) => updateAuthor(index, "role", e.target.value)}
                  options={optionList(CFP_AUTHOR_ROLES, "Select role")}
                />
                <FormInput
                  label="Organisation"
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
                  label="Country / region"
                  name={`author-country-${index}`}
                  value={author.country}
                  onChange={(e) => updateAuthor(index, "country", e.target.value)}
                />
                <FormSelect
                  label="Gender"
                  name={`author-gender-${index}`}
                  value={author.gender}
                  onChange={(e) => updateAuthor(index, "gender", e.target.value)}
                  options={optionList(CFP_GENDERS, "Select")}
                />
                <FormInput
                  label="Sector"
                  name={`author-sector-${index}`}
                  value={author.sector}
                  onChange={(e) => updateAuthor(index, "sector", e.target.value)}
                  helper="For example government, investor, provider, research."
                />
                <FormSelect
                  label="Confirmation status"
                  name={`author-confirm-${index}`}
                  value={author.confirmation}
                  onChange={(e) => updateAuthor(index, "confirmation", e.target.value)}
                  options={optionList(CFP_CONFIRMATION, "Select")}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <FormSection
        title="Session summary"
        description="Objectives, rationale and the link to financing childcare. Up to 300 words."
      >
        <FormTextarea
          label={`Session summary * (${words} / ${CFP_MIN_WORDS}–${CFP_MAX_WORDS} words)`}
          name="abstractText"
          value={form.abstractText}
          onChange={onChange}
          error={errors.abstractText}
          rows={8}
          span
        />
        <FormTextarea
          label="Session design *"
          name="sessionDesign"
          value={form.sessionDesign}
          onChange={onChange}
          error={errors.sessionDesign}
          helper="Structure, methods, and how participants will engage (panel, workshop, roundtable, pitch or demonstration)."
          rows={6}
          span
        />
        <FormTextarea
          label="Expected outcomes *"
          name="expectedOutcomes"
          value={form.expectedOutcomes}
          onChange={onChange}
          error={errors.expectedOutcomes}
          helper="Commitments, partnerships, tools or pipeline opportunities."
          rows={4}
          span
        />
      </FormSection>

      {isCapacity && (
        <FormSection
          title="Capacity building details"
          description="Required for capacity building sessions."
        >
          <FormTextarea
            label="Target audience *"
            name="targetAudience"
            value={form.targetAudience}
            onChange={onChange}
            error={errors.targetAudience}
            rows={3}
            span
          />
          <FormTextarea
            label="Learning objectives *"
            name="learningObjectives"
            value={form.learningObjectives}
            onChange={onChange}
            error={errors.learningObjectives}
            rows={3}
            span
          />
          <FormTextarea
            label="Materials"
            name="materials"
            value={form.materials}
            onChange={onChange}
            helper="Tools, handouts or other materials participants will use."
            rows={3}
            span
          />
        </FormSection>
      )}

      <FormSection title="Supporting document" description="Optional. PDF, DOC or DOCX, up to 8MB.">
        <div className="md:col-span-2" data-field="file">
          <label htmlFor="cfp-file" className={labelClass}>
            Upload proposal document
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

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <label className="flex items-start gap-3 text-sm text-gray-800">
          <input
            type="checkbox"
            name="feeConfirmed"
            checked={form.feeConfirmed}
            onChange={onChange}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-[#E5553C]"
          />
          <span>
            I confirm this proposal is submitted with the <strong>USD 2,500</strong> session proposal
            fee. Payment details will be confirmed by the organisers (TBC).
          </span>
        </label>
        {errors.feeConfirmed && <p className={errorClass}>{errors.feeConfirmed}</p>}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-gray-500">
          By submitting you confirm the information is accurate and that organisers may contact the named authors.
        </p>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E5553C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#d14b34] disabled:opacity-60"
        >
          <FileText className="h-4 w-4" />
          {loading ? "Submitting…" : "Submit session proposal"}
        </button>
      </div>
    </form>
  );
}
