import React, { useId, useState } from 'react';

function getFields(product) {
  const sheet = product.dataSheet || {};
  return {
    reference: sheet.modelReference || product.modelCode || product.reference || product.name,
    factory: sheet.factoryVersion || product.factory,
    movement: sheet.movement || product.movement || sheet.calibre,
    bezel: sheet.bezel || product.bezel,
    material: sheet.caseMaterial || product.material,
    strap: sheet.bracelet || product.bracelet_or_strap || product.bracelet,
    dimensions: sheet.caseDimensions || product.caseSize,
    resistance: sheet.waterResistance || product.waterResistance,
  };
}

function SpecificationTable({ rows }) {
  return (
    <table className="w-full table-fixed text-left text-sm leading-5 text-[var(--sf-text)]">
      <tbody>
        {rows.map(([name, value]) => (
          <tr key={name} className="align-top">
            <th scope="row" className="w-[36%] py-1.5 pr-3 font-semibold [overflow-wrap:anywhere] sm:w-[30%]">
              {name}
            </th>
            <td className="py-1.5 [overflow-wrap:anywhere]">{value || '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ProductDataSheet({ product }) {
  const fields = getFields(product);
  return <SpecificationTable rows={[
    ['Model Reference', fields.reference],
    ['Factory / Version', fields.factory],
    ['Movement', fields.movement],
    ['Bezel', fields.bezel],
    ['Case Material', fields.material],
    ['Bracelet', fields.strap],
    ['Case Dimensions', fields.dimensions],
    ['Water Resistance', fields.resistance],
  ]} />;
}

function getSpecificationTabs(product) {
  const sheet = product.dataSheet || {};
  const fields = getFields(product);
  return [
    {
      label: 'Overall',
      rows: [
        ['Reference', fields.reference],
        ['Dial Color', sheet.dial || product.dial_color || product.dial],
        ['Case', fields.material],
        ['Strap', fields.strap],
        ['Diameter', product.caseSize],
        ['Movement', fields.movement],
      ],
    },
    {
      label: 'Features',
      rows: [
        ['Bezel', fields.bezel],
        ['Crystal', sheet.crystal || product.crystal],
        ['Water Resistance', fields.resistance],
        ['Luminescence', sheet.luminescence || product.luminescence],
      ],
    },
    {
      label: 'Case',
      rows: [
        ['Dimensions', fields.dimensions],
        ['Crown', sheet.crown || product.crown],
        ['Case Back', sheet.caseBack || product.caseBack],
        ['Helium Valve', sheet.heliumValve || product.heliumValve],
      ],
    },
    {
      label: 'Movement',
      rows: [
        ['Calibre Engine', sheet.calibre || fields.movement],
        ['Frequency', sheet.frequency || product.frequency],
        ['Power Reserve', sheet.powerReserve || product.powerReserve],
        ['Daily Deviation', sheet.dailyDeviation || product.dailyDeviation],
      ],
    },
  ];
}

export default function ProductSpecifications({ product }) {
  const id = useId();
  const [activeTab, setActiveTab] = useState(0);
  const tabs = getSpecificationTabs(product);

  function handleTabKeyDown(event) {
    let nextTab;

    switch (event.key) {
      case 'ArrowLeft':
        nextTab = (activeTab + tabs.length - 1) % tabs.length;
        break;
      case 'ArrowRight':
        nextTab = (activeTab + 1) % tabs.length;
        break;
      case 'Home':
        nextTab = 0;
        break;
      case 'End':
        nextTab = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveTab(nextTab);
    event.currentTarget.children[nextTab].focus();
  }

  return (
    <section aria-label="Product specifications" className="min-w-0 border-b border-[var(--sf-line)]">
      <div
        role="tablist"
        aria-label="Specification categories"
        onKeyDown={handleTabKeyDown}
        className="flex flex-wrap gap-x-4 border-b border-[var(--sf-line)] sm:gap-x-7"
      >
        {tabs.map(({ label }, index) => (
          <button
            key={label}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
            className="-mb-px min-h-11 border-b-2 border-transparent px-1 text-sm text-[var(--sf-text-muted)] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] aria-selected:border-black aria-selected:font-semibold aria-selected:text-black"
          >
            {label}
          </button>
        ))}
      </div>

      {tabs.map(({ label, rows }, index) => (
        <div
          key={label}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={activeTab !== index}
          tabIndex={0}
          className="py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <SpecificationTable rows={rows} />
        </div>
      ))}
    </section>
  );
}
