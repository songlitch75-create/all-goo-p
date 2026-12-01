'use client';

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type {
  PortfolioItem,
  PricingPlan,
  ServiceOffering,
  SiteContent,
} from '@/types/agency';

interface CatalogPanelsProps {
  section: 'services' | 'pricing' | 'portfolio' | 'content';
  services: ServiceOffering[];
  pricingPlans: PricingPlan[];
  portfolioItems: PortfolioItem[];
  siteContent: SiteContent;
  onSaveService: (service: ServiceOffering) => Promise<void>;
  onDeleteService: (service: ServiceOffering) => void;
  onSavePlan: (plan: PricingPlan) => Promise<void>;
  onSavePortfolio: (item: PortfolioItem) => Promise<void>;
  onDeletePortfolio: (item: PortfolioItem) => void;
  onSaveSiteContent: (content: SiteContent) => Promise<void>;
}

export function AdminCatalogPanels({
  section,
  services,
  pricingPlans,
  portfolioItems,
  siteContent,
  onSaveService,
  onDeleteService,
  onSavePlan,
  onSavePortfolio,
  onDeletePortfolio,
  onSaveSiteContent,
}: CatalogPanelsProps) {
  // Services editor state
  const [svcTitle, setSvcTitle] = useState('');
  const [svcDesc, setSvcDesc] = useState('');
  const [svcSuitable, setSvcSuitable] = useState('');
  const [svcTimeline, setSvcTimeline] = useState('3–5 Weeks');
  const [svcFeatures, setSvcFeatures] = useState('');

  // Pricing editor state
  const [editingPlan, setEditingPlan] = useState<PricingPlan | null>(null);

  // Portfolio editor state
  const [portName, setPortName] = useState('');
  const [portCategory, setPortCategory] = useState('Digital Agency Platform');
  const [portDesc, setPortDesc] = useState('');
  const [portImage, setPortImage] = useState('/images/project_aqua_agency_1795429204489.jpg');
  const [portTech, setPortTech] = useState('React, TypeScript, Tailwind CSS');
  const [portConcept, setPortConcept] = useState(true);

  // Site Content editor state
  const [contentDraft, setContentDraft] = useState<SiteContent>(siteContent);

  if (section === 'services') {
    const handleAddService = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!svcTitle.trim() || !svcDesc.trim()) return;
      const slug = svcTitle
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      await onSaveService({
        id: slug || `service-${Date.now()}`,
        slug: slug || `service-${Date.now()}`,
        title: svcTitle.trim(),
        shortDescription: svcDesc.trim().slice(0, 180),
        description: svcDesc.trim(),
        features: svcFeatures
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        benefits: ['Clear scope and milestone transparency'],
        suitableFor: svcSuitable.trim() || 'Startups and growing companies.',
        deliveryEstimate: svcTimeline.trim() || '3–5 Weeks',
        sortOrder: services.length + 1,
        isActive: true,
      });
      setSvcTitle('');
      setSvcDesc('');
      setSvcSuitable('');
      setSvcFeatures('');
    };

    return (
      <div className="space-y-6">
        <form
          onSubmit={handleAddService}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-base font-semibold">Add Service Offering</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              required
              value={svcTitle}
              onChange={(e) => setSvcTitle(e.target.value)}
              placeholder="Service Title"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
            <input
              value={svcTimeline}
              onChange={(e) => setSvcTimeline(e.target.value)}
              placeholder="Delivery Estimate (e.g. 3–5 Weeks)"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <textarea
            required
            rows={2}
            value={svcDesc}
            onChange={(e) => setSvcDesc(e.target.value)}
            placeholder="Service description..."
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              value={svcSuitable}
              onChange={(e) => setSvcSuitable(e.target.value)}
              placeholder="Suitable Client Type"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
            <input
              value={svcFeatures}
              onChange={(e) => setSvcFeatures(e.target.value)}
              placeholder="Comma-separated features"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-medium text-white hover:bg-[#0369A1]"
          >
            <Plus className="w-4 h-4" />
            <span>Save Service</span>
          </button>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
          {services.map((svc) => (
            <div key={svc.id} className="p-5 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-display text-base font-semibold text-[#0B192C]">
                  {svc.title}
                </p>
                <p className="text-xs text-slate-500">
                  {svc.deliveryEstimate} · {svc.isActive ? 'Visible on Public Site' : 'Hidden'}
                </p>
                <p className="text-sm text-slate-600">{svc.description}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void onSaveService({ ...svc, isActive: !svc.isActive })}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
                >
                  {svc.isActive ? 'Hide' : 'Publish'}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteService(svc)}
                  aria-label={`Delete service ${svc.title}`}
                  className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'pricing') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
                  <span className="font-mono text-xs text-slate-500">
                    {plan.deliveryEstimate}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{plan.audience}</p>
                <p className="font-display text-3xl font-semibold tabular-nums">
                  ${plan.price.toLocaleString()} {plan.currency}
                </p>
                <ul className="text-xs text-slate-600 space-y-1 pt-2">
                  {plan.features.map((f) => (
                    <li key={f}>· {f}</li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setEditingPlan({ ...plan })}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium hover:bg-slate-50"
              >
                Edit {plan.name} Package
              </button>
            </div>
          ))}
        </div>

        {editingPlan && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await onSavePlan(editingPlan);
              setEditingPlan(null);
            }}
            className="rounded-2xl border border-[#0284C7] bg-white p-6 space-y-4"
          >
            <h3 className="font-display text-base font-semibold">
              Configure {editingPlan.name} Pricing
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium mb-1">Price (Number)</label>
                <input
                  type="number"
                  min={0}
                  required
                  value={editingPlan.price}
                  onChange={(e) =>
                    setEditingPlan({ ...editingPlan, price: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Currency</label>
                <input
                  type="text"
                  required
                  value={editingPlan.currency}
                  onChange={(e) =>
                    setEditingPlan({ ...editingPlan, currency: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Delivery Estimate</label>
                <input
                  type="text"
                  required
                  value={editingPlan.deliveryEstimate}
                  onChange={(e) =>
                    setEditingPlan({
                      ...editingPlan,
                      deliveryEstimate: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">
                Features (one per line)
              </label>
              <textarea
                rows={4}
                value={editingPlan.features.join('\n')}
                onChange={(e) =>
                  setEditingPlan({
                    ...editingPlan,
                    features: e.target.value
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingPlan(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#0284C7] px-4 py-2 text-xs font-medium text-white"
              >
                Save Package Changes
              </button>
            </div>
          </form>
        )}
      </div>
    );
  }

  if (section === 'portfolio') {
    const handleAddPortfolio = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!portName.trim() || !portDesc.trim()) return;
      const slug = portName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      await onSavePortfolio({
        id: slug || `portfolio-${Date.now()}`,
        slug: slug || `portfolio-${Date.now()}`,
        name: portName.trim(),
        category: portCategory.trim(),
        description: portDesc.trim(),
        previewImage: portImage.trim(),
        technologies: portTech
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        status: portConcept ? 'Concept Showcase' : 'Completed Client Work',
        isConcept: portConcept,
        sortOrder: portfolioItems.length + 1,
      });
      setPortName('');
      setPortDesc('');
    };

    return (
      <div className="space-y-6">
        <form
          onSubmit={handleAddPortfolio}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-base font-semibold">Add Portfolio Project</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              required
              value={portName}
              onChange={(e) => setPortName(e.target.value)}
              placeholder="Project Name"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
            <input
              required
              value={portCategory}
              onChange={(e) => setPortCategory(e.target.value)}
              placeholder="Category"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <textarea
            required
            rows={2}
            value={portDesc}
            onChange={(e) => setPortDesc(e.target.value)}
            placeholder="Project summary..."
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              value={portImage}
              onChange={(e) => setPortImage(e.target.value)}
              placeholder="Preview Image Path"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
            <input
              value={portTech}
              onChange={(e) => setPortTech(e.target.value)}
              placeholder="Technologies (comma-separated)"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={portConcept}
              onChange={(e) => setPortConcept(e.target.checked)}
            />
            <span>Label as Concept Showcase</span>
          </label>
          <div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-medium text-white"
            >
              <Plus className="w-4 h-4" />
              <span>Save Portfolio Entry</span>
            </button>
          </div>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
          {portfolioItems.map((item) => (
            <div key={item.id} className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-sm font-semibold">{item.name}</p>
                <p className="text-xs text-slate-500">
                  {item.category} · {item.isConcept ? 'Concept Showcase' : item.status}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDeletePortfolio(item)}
                aria-label={`Delete portfolio item ${item.name}`}
                className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await onSaveSiteContent(contentDraft);
      }}
      className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
    >
      <h2 className="font-display text-base font-semibold">
        Public Website Content Editor
      </h2>
      <div>
        <label className="block text-xs font-medium mb-1">Hero Headline</label>
        <input
          required
          value={contentDraft.heroTitle}
          onChange={(e) =>
            setContentDraft({ ...contentDraft, heroTitle: e.target.value })
          }
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-medium mb-1">Hero Subtitle</label>
        <textarea
          required
          rows={2}
          value={contentDraft.heroSubtitle}
          onChange={(e) =>
            setContentDraft({ ...contentDraft, heroSubtitle: e.target.value })
          }
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-medium mb-1">Studio Introduction</label>
        <textarea
          rows={3}
          value={contentDraft.studioIntro || ''}
          onChange={(e) =>
            setContentDraft({ ...contentDraft, studioIntro: e.target.value })
          }
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium mb-1">Mission</label>
          <textarea
            rows={3}
            value={contentDraft.mission || ''}
            onChange={(e) =>
              setContentDraft({ ...contentDraft, mission: e.target.value })
            }
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Vision</label>
          <textarea
            rows={3}
            value={contentDraft.vision || ''}
            onChange={(e) =>
              setContentDraft({ ...contentDraft, vision: e.target.value })
            }
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium mb-1">Business Email</label>
        <input
          type="email"
          required
          value={contentDraft.businessEmail}
          onChange={(e) =>
            setContentDraft({ ...contentDraft, businessEmail: e.target.value })
          }
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
        />
      </div>
      <button
        type="submit"
        className="rounded-xl bg-[#0B192C] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#132844]"
      >
        Publish Content Changes
      </button>
    </form>
  );
}
