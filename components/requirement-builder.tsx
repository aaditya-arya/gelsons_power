"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Phone } from "lucide-react";
import { categories, phone } from "@/lib/content";
export function RequirementBuilder({
  itemOptions = [],
  categoryOptions = [],
}: {
  itemOptions?: { slug: string; name: string; variant: string }[];
  categoryOptions?: { slug: string; name: string }[];
}) {
  const options = [
    ...categories.map((c) => ({ slug: c.slug, name: c.name })),
    ...categoryOptions.filter(
      (c) => !categories.some((a) => a.slug === c.slug),
    ),
  ];
  const [selectedItem, setSelectedItem] = useState<{
    slug: string;
    name: string;
    variant: string;
  } | null>(null);
  const [product, setProduct] = useState("online-ups");
  const [load, setLoad] = useState("");
  const [backup, setBackup] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    if (options.some((c) => c.slug === slug)) setProduct(slug!);
    const itemSlug = new URLSearchParams(window.location.search).get("item");
    const item = itemOptions.find((i) => i.slug === itemSlug);
    if (item) {
      setSelectedItem(item);
      setProduct("item:" + item.slug);
    }
  }, []);
  function prepare(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setCopied(false);
    setSummary(
      `Hello Gelsons Power Solutions, I would like to discuss ${product.startsWith("item:") && selectedItem ? selectedItem.name + (selectedItem.variant ? " (" + selectedItem.variant + ")" : "") : options.find((c) => c.slug === product)?.name || product}.\nLoad / equipment: ${load || "To be discussed"}\nBackup duration: ${backup || "To be discussed"}\nLocation: ${location || "To be discussed"}${notes ? "\nAdditional details: " + notes : ""}`,
    );
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <div className="builder">
      <span className="eyebrow">PLAN YOUR CONVERSATION</span>
      <h2>
        Know what to ask.
        <br />
        Get a better start.
      </h2>
      <p>
        No personal details needed. Prepare a short brief to keep handy when you
        call.
      </p>
      <form onSubmit={prepare}>
        <label>
          What do you need?
          <select
            value={product}
            onChange={(e) => {
              setProduct(e.target.value);
              setSummary("");
            }}
          >
            {selectedItem && (
              <option value={"item:" + selectedItem.slug}>
                {selectedItem.name}
                {selectedItem.variant ? " · " + selectedItem.variant : ""}
              </option>
            )}
            {options.map((c) => (
              <option value={c.slug} key={c.slug}>
                {c.name}
              </option>
            ))}
            <option value="UPS service or repair">UPS service or repair</option>
            <option value="Annual maintenance contract">
              Annual maintenance contract
            </option>
            <option value="Battery replacement">Battery replacement</option>
            <option value="Help choosing a solution">
              Help choosing a solution
            </option>
          </select>
        </label>
        <div className="form-grid">
          <label>
            Equipment or load <span>(optional)</span>
            <input
              maxLength={200}
              value={load}
              onChange={(e) => {
                setLoad(e.target.value);
                setSummary("");
              }}
              placeholder="e.g. 10 computers, or 3 kW"
            />
          </label>
          <label>
            Backup duration <span>(optional)</span>
            <input
              maxLength={100}
              value={backup}
              onChange={(e) => {
                setBackup(e.target.value);
                setSummary("");
              }}
              placeholder="e.g. 30 minutes"
            />
          </label>
        </div>
        <label>
          Your site location <span>(optional)</span>
          <input
            maxLength={150}
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setSummary("");
            }}
            placeholder="City or area"
          />
        </label>
        <label>
          Anything else? <span>(optional)</span>
          <textarea
            maxLength={1000}
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              setSummary("");
            }}
            placeholder="Existing model, fault code or a question for our team"
            rows={3}
          />
        </label>
        <button className="button dark" type="submit">
          Prepare my call brief <ArrowUpRight size={18} />
        </button>
        <p className="form-note">
          This tool runs in your browser. It does not send an enquiry or request
          a callback.
        </p>
      </form>
      {summary && (
        <div className="brief-result" role="status">
          <h3>Your call brief is ready.</h3>
          <textarea
            aria-label="Your prepared call brief"
            readOnly
            rows={7}
            value={summary}
          />
          <div>
            <button className="text-link" type="button" onClick={copy}>
              {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
              {copied ? "Copied" : "Copy brief"}
            </button>
            <a href={phone.href} className="button small">
              <Phone size={16} /> Call now
            </a>
          </div>
          {copyError && (
            <p>
              Select and copy the brief above. Clipboard access is unavailable
              in this browser.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
