import { useState, type FormEvent } from 'react'
import {
  asphaltCrackingFields,
  asphaltCrackingQuestions,
  asphaltDistressCategoryOptions,
  asphaltPatchesPotholesFields,
  asphaltSurfaceDefectFields,
  asphaltSurfaceDefectQuestions,
  asphaltSurfaceDeformationFields,
  asphaltSurfaceDeformationQuestions,
  bridgePrimaryDistressFields,
  bridgePrimaryFields,
  bridgeSecondaryDistressFields,
  bridgeSecondaryFields,
  concreteDeepCrackingFields,
  concreteDeepCrackingQuestions,
  concreteDistressCategoryOptions,
  concretePatchesSpallingFields,
  concreteSurfaceDefectsFields,
  concreteSurfaceDefectsQuestions,
  concreteSurfaceDeformationFields,
  curbConditionFields,
  curbDistressFields,
  curbPrimaryFields,
  deckPrimaryDistressFields,
  deckPrimaryFields,
  deckSecondaryDistressFields,
  deckSecondaryFields,
  getInfraDistressOrder,
  gravelDistressCategoryOptions,
  gravelDrainageFields,
  gravelSurfaceDefectFields,
  gravelSurfaceDeformationFields,
  gravelSurfaceDeformationQuestions,
  infraSeverityOptions,
  openSpaceConditionCategories,
  openSpaceRatingScale,
  openSpaceStructuresPrimaryFields,
  padPrimaryFields,
  pavingBlockDeficiencyFields,
  pavingJointDeficiencyFields,
  pavingStoneDistressCategoryOptions,
  pavingSurfaceDefectDeformationFields,
  pavingSurfaceDeformationQuestions,
  retainingDistressFields,
  retainingPrimaryFields,
  roadPrimaryFields,
  stairsPrimaryFields,
  trailDistressSurfaceOptions,
  trailHazardGraffitiFields,
  trailPrimaryFields,
  type EngineeredLineType,
  type InfraAttributeField,
  type InfraDistressField,
  type InfraQuestionGroup,
} from './infrastructureConfig'

type InfrastructureFormProps = {
  assetId: string
  assetType: EngineeredLineType
  assessment: Record<string, string>
  onChange: (key: string, value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  isSaved: boolean
  validationErrors: string[]
  validationLabels: Record<string, string>
  showValidationAlert: boolean
  assetPresenceOptions: string[]
  safetyHazardOptions: string[]
  graffitiOptions: string[]
}

function InfraSelectChevron() {
  return (
    <span className="select-chevron" aria-hidden="true">
      <svg width="12" height="7" viewBox="0 0 12 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 1.5L6 5.5L11 1.5" />
      </svg>
    </span>
  )
}

function InfraAttributeInput({
  field,
  value,
  onChange,
  hasError,
}: {
  field: InfraAttributeField
  value: string
  onChange: (key: string, value: string) => void
  hasError?: boolean
}) {
  const storageKey = field.fieldKey ?? field.label

  return (
    <label className="distress-field">
      <span>
        {field.label}
        {field.required && <span className="required-asterisk">*</span>}
      </span>
      {field.options ? (
        <span className={`select-wrap${hasError ? ' select-wrap--error' : ''}`}>
          <select
            value={value}
            onChange={(event) => onChange(storageKey, event.target.value)}
            className={!value ? 'select--empty' : ''}
            style={{ color: value ? '#20342f' : '#9aa79f' }}
          >
            <option value="" style={{ color: '#9aa79f' }}>No value</option>
            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <InfraSelectChevron />
        </span>
      ) : field.kind === 'textarea' ? (
        <textarea
          className={`assessment-text-input assessment-text-input--textarea${hasError ? ' assessment-text-input--error' : ''}`}
          value={value}
          onChange={(event) => onChange(storageKey, event.target.value)}
        />
      ) : (
        <span className={field.unit ? 'measurement-wrap' : undefined}>
          <input
            className={`assessment-text-input${hasError ? ' assessment-text-input--error' : ''}`}
            type="text"
            value={value}
            onChange={(event) => onChange(storageKey, event.target.value)}
          />
          {field.unit && <span>{field.unit}</span>}
        </span>
      )}
      {hasError && <span className="field-error-text">Required</span>}
      {field.helperText && <small className="field-helper">{field.helperText}</small>}
    </label>
  )
}

function InfraAnyDistressSelect({
  value,
  onChange,
  hasError,
}: {
  value: string
  onChange: (value: string) => void
  hasError?: boolean
}) {
  return (
    <label className="distress-field">
      <span>
        Any Distress?
        <span className="required-asterisk">*</span>
      </span>
      <span className={`select-wrap${hasError ? ' select-wrap--error' : ''}`}>
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={!value ? 'select--empty' : ''}
          style={{ color: value ? '#20342f' : '#9aa79f' }}
        >
          <option value="" style={{ color: '#9aa79f' }}>No value</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
        <InfraSelectChevron />
      </span>
      {hasError && <span className="field-error-text">Required</span>}
    </label>
  )
}

function InfraDistressFieldList({
  fields,
  assessment,
  onChange,
}: {
  fields: InfraDistressField[]
  assessment: Record<string, string>
  onChange: (key: string, value: string) => void
}) {
  return (
    <>
      {fields.flatMap((field) => {
        const selectedValue = assessment[field.fieldKey] ?? ''
        const isOther = field.label === 'Other Distress'
        const descKey = `${field.fieldKey} Description`
        const options = field.options ?? infraSeverityOptions

        const row = (
          <label className="distress-field" key={field.fieldKey}>
            <span>{field.label}</span>
            <span className="select-wrap">
              <select
                value={selectedValue}
                className={!selectedValue ? 'select--empty' : ''}
                style={{ color: selectedValue ? '#20342f' : '#9aa79f' }}
                onChange={(event) => {
                  const nextVal = event.target.value
                  onChange(field.fieldKey, nextVal)
                  if (isOther && nextVal === '') {
                    onChange(descKey, '')
                  }
                }}
              >
                <option value="" style={{ color: '#9aa79f' }}>No value</option>
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <InfraSelectChevron />
            </span>
            {field.helperText && <small className="field-helper">{field.helperText}</small>}
          </label>
        )

        if (isOther && selectedValue !== '') {
          return [
            row,
            <label className="distress-field" key={descKey}>
              <span>Other Distress Description</span>
              <input
                className="assessment-text-input"
                type="text"
                value={assessment[descKey] ?? ''}
                onChange={(event) => onChange(descKey, event.target.value)}
                placeholder="Describe observed distress"
              />
            </label>,
          ]
        }

        return [row]
      })}
    </>
  )
}

function CollapsibleQuestionBox({
  group,
  assessment,
  onChange,
}: {
  group: InfraQuestionGroup
  assessment: Record<string, string>
  onChange: (key: string, value: string) => void
}) {
  const [isExpanded, setIsExpanded] = useState(false)
  const answeredCount = group.questions.filter((q) => Boolean((assessment[q.fieldKey] ?? '').trim())).length

  return (
    <div className={`infra-collapsible-box${isExpanded ? ' infra-collapsible-box--open' : ''}`}>
      <button
        type="button"
        className="infra-collapsible-toggle"
        aria-expanded={isExpanded}
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        <span className="infra-collapsible-title-wrap">
          <span className="infra-collapsible-chevron" aria-hidden="true">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isExpanded ? <path d="M1.5 3L5 6.5L8.5 3" /> : <path d="M3 1.5L6.5 5L3 8.5" />}
            </svg>
          </span>
          <span className="infra-collapsible-title">{group.title}</span>
        </span>
        <span className="infra-collapsible-meta">
          {answeredCount}/{group.questions.length}
        </span>
      </button>

      {isExpanded && (
        <div className="infra-collapsible-body">
          {group.questions.map((question) => {
            const currentValue = assessment[question.fieldKey] ?? ''
            return (
              <div className="infra-mc-question" key={question.fieldKey}>
                <span className="infra-mc-label">{question.label}</span>
                <div className="infra-mc-options" role="radiogroup" aria-label={question.label}>
                  {question.options.map((opt) => {
                    const isSelected = currentValue === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`infra-mc-pill${isSelected ? ' infra-mc-pill--selected' : ''}`}
                        onClick={() => onChange(question.fieldKey, isSelected ? '' : opt)}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
                {question.helperText && <small className="field-helper">{question.helperText}</small>}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function filterDistressByMaterial(fields: InfraDistressField[], assessment: Record<string, string>): InfraDistressField[] {
  const normalizedSelected = (material: string) => material.trim().toLowerCase()
  return fields
    .filter((field) => {
      if (field.alwaysVisible) return true
      if (!field.materialField || !field.materials) return true
      const val = assessment[field.materialField]
      if (!val) return false
      return field.materials.some((m) => normalizedSelected(m) === normalizedSelected(val))
    })
    .sort((a, b) => getInfraDistressOrder(a.label) - getInfraDistressOrder(b.label))
}

function SurfaceDistressSection({
  title,
  assessment,
  onChange,
  validationErrors,
}: {
  title: string
  assessment: Record<string, string>
  onChange: (key: string, value: string) => void
  validationErrors: string[]
}) {
  const trailDistressSurface = assessment['Surface Type or Hazards/Graffiti'] ?? ''
  const asphaltCategory = assessment['Asphalt Distress Category'] ?? ''
  const showCracking = asphaltCategory === 'Cracking' || asphaltCategory === 'ALL Distress'
  const showPatches = asphaltCategory === 'Patches & Potholes' || asphaltCategory === 'ALL Distress'
  const showDeformations = asphaltCategory === 'Surface Deformations' || asphaltCategory === 'ALL Distress'
  const showDefects = asphaltCategory === 'Surface Defects' || asphaltCategory === 'ALL Distress'

  const concreteCategory = assessment['Concrete Distress Category'] ?? ''
  const showConcreteDeepCracking = concreteCategory === 'Deep Cracking' || concreteCategory === 'ALL Distress'
  const showConcretePatches = concreteCategory === 'Patches & Spalling' || concreteCategory === 'ALL Distress'
  const showConcreteDefects = concreteCategory === 'Surface Defects/Shallow Cracks' || concreteCategory === 'ALL Distress'
  const showConcreteDeformations = concreteCategory === 'Surface Deformations' || concreteCategory === 'ALL Distress'

  const gravelCategory = assessment['Gravel/Shale/Crushed Rock Distress Category'] ?? ''
  const showGravelDeformations = gravelCategory === 'Surface Deformations' || gravelCategory === 'ALL Distress'
  const showGravelDefects = gravelCategory === 'Surface Defects' || gravelCategory === 'ALL Distress'
  const showGravelDrainage = gravelCategory === 'Drainage' || gravelCategory === 'ALL Distress'

  const pavingCategory = assessment['Paving Stone/Brick Distress Category'] ?? ''
  const showPavingBlocks = pavingCategory === 'Block Deficiencies' || pavingCategory === 'ALL Distress'
  const showPavingSurface = pavingCategory === 'Surface Defects and Deformations' || pavingCategory === 'ALL Distress'
  const showPavingJoints = pavingCategory === 'Joint Deficiencies' || pavingCategory === 'ALL Distress'

  return (
    <section className="assessment-section component-section">
      <h2>{title}</h2>
      <div className="distress-fields">
        <label className="distress-field">
          <span>
            Surface Type or Hazards/Graffiti
            <span className="required-asterisk">*</span>
          </span>
          <span className={`select-wrap${validationErrors.includes('Surface Type or Hazards/Graffiti') ? ' select-wrap--error' : ''}`}>
            <select
              value={trailDistressSurface}
              onChange={(event) => onChange('Surface Type or Hazards/Graffiti', event.target.value)}
              className={!trailDistressSurface ? 'select--empty' : ''}
              style={{ color: trailDistressSurface ? '#20342f' : '#9aa79f' }}
            >
              <option value="" style={{ color: '#9aa79f' }}>No value</option>
              {trailDistressSurfaceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <InfraSelectChevron />
          </span>
          {validationErrors.includes('Surface Type or Hazards/Graffiti') && (
            <span className="field-error-text">Required</span>
          )}
        </label>

        {trailDistressSurface === 'Asphalt' && (
          <label className="distress-field">
            <span>
              Asphalt Distress Category
              <span className="required-asterisk">*</span>
            </span>
            <span className={`select-wrap${validationErrors.includes('Asphalt Distress Category') ? ' select-wrap--error' : ''}`}>
              <select
                value={asphaltCategory}
                onChange={(event) => onChange('Asphalt Distress Category', event.target.value)}
                className={!asphaltCategory ? 'select--empty' : ''}
                style={{ color: asphaltCategory ? '#20342f' : '#9aa79f' }}
              >
                <option value="" style={{ color: '#9aa79f' }}>No value</option>
                {asphaltDistressCategoryOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <InfraSelectChevron />
            </span>
            {validationErrors.includes('Asphalt Distress Category') && (
              <span className="field-error-text">Required</span>
            )}
          </label>
        )}

        {trailDistressSurface === 'Concrete' && (
          <label className="distress-field">
            <span>
              Concrete Distress Category
              <span className="required-asterisk">*</span>
            </span>
            <span className={`select-wrap${validationErrors.includes('Concrete Distress Category') ? ' select-wrap--error' : ''}`}>
              <select
                value={concreteCategory}
                onChange={(event) => onChange('Concrete Distress Category', event.target.value)}
                className={!concreteCategory ? 'select--empty' : ''}
                style={{ color: concreteCategory ? '#20342f' : '#9aa79f' }}
              >
                <option value="" style={{ color: '#9aa79f' }}>No value</option>
                {concreteDistressCategoryOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <InfraSelectChevron />
            </span>
            {validationErrors.includes('Concrete Distress Category') && (
              <span className="field-error-text">Required</span>
            )}
          </label>
        )}

        {trailDistressSurface === 'Gravel/Shale/Crushed Rock' && (
          <label className="distress-field">
            <span>
              Gravel/Shale/Crushed Rock Distress Category
              <span className="required-asterisk">*</span>
            </span>
            <span className={`select-wrap${validationErrors.includes('Gravel/Shale/Crushed Rock Distress Category') ? ' select-wrap--error' : ''}`}>
              <select
                value={gravelCategory}
                onChange={(event) => onChange('Gravel/Shale/Crushed Rock Distress Category', event.target.value)}
                className={!gravelCategory ? 'select--empty' : ''}
                style={{ color: gravelCategory ? '#20342f' : '#9aa79f' }}
              >
                <option value="" style={{ color: '#9aa79f' }}>No value</option>
                {gravelDistressCategoryOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <InfraSelectChevron />
            </span>
            {validationErrors.includes('Gravel/Shale/Crushed Rock Distress Category') && (
              <span className="field-error-text">Required</span>
            )}
          </label>
        )}

        {trailDistressSurface === 'Paving Stone/Brick' && (
          <label className="distress-field">
            <span>
              Paving Stone/Brick Distress Category
              <span className="required-asterisk">*</span>
            </span>
            <span className={`select-wrap${validationErrors.includes('Paving Stone/Brick Distress Category') ? ' select-wrap--error' : ''}`}>
              <select
                value={pavingCategory}
                onChange={(event) => onChange('Paving Stone/Brick Distress Category', event.target.value)}
                className={!pavingCategory ? 'select--empty' : ''}
                style={{ color: pavingCategory ? '#20342f' : '#9aa79f' }}
              >
                <option value="" style={{ color: '#9aa79f' }}>No value</option>
                {pavingStoneDistressCategoryOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <InfraSelectChevron />
            </span>
            {validationErrors.includes('Paving Stone/Brick Distress Category') && (
              <span className="field-error-text">Required</span>
            )}
          </label>
        )}
      </div>

      {trailDistressSurface === 'Graffiti/Drainage/Hazard Issues' && (
        <div className="infra-category-block">
          <p className="field-helper distress-reminder">
            Report ALL Trip Hazards as separate point from distress reporting
          </p>
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={trailHazardGraffitiFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
        </div>
      )}

      {trailDistressSurface === 'Gravel/Shale/Crushed Rock' && showGravelDeformations && (
        <div className="infra-category-block">
          {gravelCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Surface Deformations</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={gravelSurfaceDeformationFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
          <CollapsibleQuestionBox
            group={gravelSurfaceDeformationQuestions}
            assessment={assessment}
            onChange={onChange}
          />
        </div>
      )}

      {trailDistressSurface === 'Gravel/Shale/Crushed Rock' && showGravelDefects && (
        <div className="infra-category-block">
          {gravelCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Surface Defects</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={gravelSurfaceDefectFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
        </div>
      )}

      {trailDistressSurface === 'Gravel/Shale/Crushed Rock' && showGravelDrainage && (
        <div className="infra-category-block">
          {gravelCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Drainage</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={gravelDrainageFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
        </div>
      )}

      {trailDistressSurface === 'Paving Stone/Brick' && showPavingBlocks && (
        <div className="infra-category-block">
          {pavingCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Block Deficiencies</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={pavingBlockDeficiencyFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
        </div>
      )}

      {trailDistressSurface === 'Paving Stone/Brick' && showPavingSurface && (
        <div className="infra-category-block">
          {pavingCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Surface Defects and Deformations</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={pavingSurfaceDefectDeformationFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
          <CollapsibleQuestionBox
            group={pavingSurfaceDeformationQuestions}
            assessment={assessment}
            onChange={onChange}
          />
        </div>
      )}

      {trailDistressSurface === 'Paving Stone/Brick' && showPavingJoints && (
        <div className="infra-category-block">
          {pavingCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Joint Deficiencies</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={pavingJointDeficiencyFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
        </div>
      )}

      {trailDistressSurface === 'Concrete' && showConcreteDeepCracking && (
        <div className="infra-category-block">
          {concreteCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Deep Cracking</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={concreteDeepCrackingFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
          <CollapsibleQuestionBox
            group={concreteDeepCrackingQuestions}
            assessment={assessment}
            onChange={onChange}
          />
        </div>
      )}

      {trailDistressSurface === 'Concrete' && showConcretePatches && (
        <div className="infra-category-block">
          {concreteCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Patches &amp; Spalling</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={concretePatchesSpallingFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
        </div>
      )}

      {trailDistressSurface === 'Concrete' && showConcreteDefects && (
        <div className="infra-category-block">
          {concreteCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Surface Defects/Shallow Cracks</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={concreteSurfaceDefectsFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
          <CollapsibleQuestionBox
            group={concreteSurfaceDefectsQuestions}
            assessment={assessment}
            onChange={onChange}
          />
        </div>
      )}

      {trailDistressSurface === 'Concrete' && showConcreteDeformations && (
        <div className="infra-category-block">
          {concreteCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Surface Deformations</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={concreteSurfaceDeformationFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
        </div>
      )}

      {trailDistressSurface === 'Asphalt' && showCracking && (
        <div className="infra-category-block">
          {asphaltCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Cracking</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={asphaltCrackingFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
          <CollapsibleQuestionBox
            group={asphaltCrackingQuestions}
            assessment={assessment}
            onChange={onChange}
          />
        </div>
      )}

      {trailDistressSurface === 'Asphalt' && showPatches && (
        <div className="infra-category-block">
          {asphaltCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Patches &amp; Potholes</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={asphaltPatchesPotholesFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
        </div>
      )}

      {trailDistressSurface === 'Asphalt' && showDeformations && (
        <div className="infra-category-block">
          {asphaltCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Surface Deformations</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={asphaltSurfaceDeformationFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
          <CollapsibleQuestionBox
            group={asphaltSurfaceDeformationQuestions}
            assessment={assessment}
            onChange={onChange}
          />
        </div>
      )}

      {trailDistressSurface === 'Asphalt' && showDefects && (
        <div className="infra-category-block">
          {asphaltCategory === 'ALL Distress' && (
            <h3 className="infra-category-subheading">Surface Defects</h3>
          )}
          <div className="distress-fields">
            <InfraDistressFieldList
              fields={asphaltSurfaceDefectFields}
              assessment={assessment}
              onChange={onChange}
            />
          </div>
          <CollapsibleQuestionBox
            group={asphaltSurfaceDefectQuestions}
            assessment={assessment}
            onChange={onChange}
          />
        </div>
      )}
    </section>
  )
}

function OpenSpaceStructuresConditionSection({
  assessment,
  onChange,
  validationErrors,
}: {
  assessment: Record<string, string>
  onChange: (key: string, value: string) => void
  validationErrors: string[]
}) {
  const [showObservations, setShowObservations] = useState(false)

  const ratedCategories = openSpaceConditionCategories.map((cat) => {
    const val = assessment[cat.fieldKey] ?? ''
    const matched = cat.options.find((opt) => opt.value === val)
    return { cat, matched }
  })
  const ratedCount = ratedCategories.filter((item) => Boolean(item.matched)).length
  const totalWeightedScore = ratedCategories.reduce(
    (sum, item) => sum + (item.matched ? item.matched.rating * item.cat.weight : 0),
    0,
  )
  const ratedWeightSum = ratedCategories.reduce(
    (sum, item) => sum + (item.matched ? item.cat.weight : 0),
    0,
  )
  const observationCount = openSpaceConditionCategories.filter((cat) =>
    Boolean((assessment[cat.observationKey] ?? '').trim()),
  ).length

  return (
    <section className="assessment-section component-section">
      <div className="infra-matrix-header">
        <h2>Condition Rating Matrix</h2>
        {ratedCount > 0 && (
          <span className="infra-matrix-score-pill">
            Weighted: {totalWeightedScore.toFixed(2)} / {(ratedWeightSum * 5).toFixed(2)}
          </span>
        )}
      </div>
      <p className="field-helper distress-reminder">
        Ref: National Building Code - Alberta Edition (NBC-AE) &amp; IIMM/ISO 55000. Rate each category 1–5 matching field condition.
      </p>

      <div className="infra-matrix-scale" aria-label="Condition rating scale reference">
        {openSpaceRatingScale.map((item) => (
          <div key={item.rating} className={`infra-matrix-scale-chip infra-matrix-scale-chip--${item.toneClass}`}>
            <strong>{item.shortLabel}</strong>
            <span>{item.riskLabel}</span>
          </div>
        ))}
      </div>

      <div className="distress-fields">
        {ratedCategories.map(({ cat, matched }) => {
          const currentValue = assessment[cat.fieldKey] ?? ''
          const hasError = validationErrors.includes(cat.fieldKey)
          const weightedPts = matched ? (matched.rating * cat.weight).toFixed(2) : null
          const maxPts = (5 * cat.weight).toFixed(2)

          return (
            <div className="infra-matrix-category" key={cat.fieldKey}>
              <label className="distress-field">
                <span className="infra-matrix-label-row">
                  <span>
                    {cat.label}
                    {cat.required && <span className="required-asterisk">*</span>}
                  </span>
                  <span className="infra-matrix-weight-badge">Weight: {cat.weightLabel}</span>
                </span>
                <span className={`select-wrap${hasError ? ' select-wrap--error' : ''}`}>
                  <select
                    value={currentValue}
                    onChange={(event) => onChange(cat.fieldKey, event.target.value)}
                    className={!currentValue ? 'select--empty' : ''}
                    style={{ color: currentValue ? '#20342f' : '#9aa79f' }}
                  >
                    <option value="" style={{ color: '#9aa79f' }}>No value</option>
                    {cat.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.levelLabel} ({opt.riskLabel}) — {opt.description}
                      </option>
                    ))}
                  </select>
                  <InfraSelectChevron />
                </span>
                {hasError && <span className="field-error-text">Required</span>}
                <small className="field-helper">{cat.criterion}</small>
              </label>

              {matched && (
                <div className={`infra-matrix-selected-card infra-matrix-selected-card--rate-${matched.rating}`}>
                  <div className="infra-matrix-selected-top">
                    <span className={`infra-matrix-rating-tag infra-matrix-rating-tag--rate-${matched.rating}`}>
                      {matched.levelLabel} · {matched.riskLabel}
                    </span>
                    <span className="infra-matrix-pts">
                      {weightedPts} / {maxPts} pts
                    </span>
                  </div>
                  <p>{matched.description}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className={`infra-collapsible-box${showObservations ? ' infra-collapsible-box--open' : ''}`}>
        <button
          type="button"
          className="infra-collapsible-toggle"
          aria-expanded={showObservations}
          onClick={() => setShowObservations((prev) => !prev)}
        >
          <span className="infra-collapsible-title-wrap">
            <span className="infra-collapsible-chevron" aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {showObservations ? <path d="M1.5 3L5 6.5L8.5 3" /> : <path d="M3 1.5L6.5 5L3 8.5" />}
              </svg>
            </span>
            <span className="infra-collapsible-title">Category Field Observations &amp; Defect Measurements</span>
          </span>
          <span className="infra-collapsible-meta">
            {observationCount}/{openSpaceConditionCategories.length}
          </span>
        </button>

        {showObservations && (
          <div className="infra-collapsible-body">
            {openSpaceConditionCategories.map((cat) => (
              <label className="distress-field" key={cat.observationKey}>
                <span>{cat.label} — Observations</span>
                <textarea
                  className="assessment-text-input assessment-text-input--textarea"
                  value={assessment[cat.observationKey] ?? ''}
                  onChange={(event) => onChange(cat.observationKey, event.target.value)}
                  placeholder={cat.observationPlaceholder}
                />
              </label>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function InfrastructureForm({
  assetId,
  assetType,
  assessment,
  onChange,
  onSubmit,
  isSaved,
  validationErrors,
  validationLabels,
  showValidationAlert,
  assetPresenceOptions,
  safetyHazardOptions,
  graffitiOptions,
}: InfrastructureFormProps) {
  const isPresent = assessment['Asset Present'] === 'Yes'

  const curbPrimaryDistress = filterDistressByMaterial(curbDistressFields, assessment)
  const bridgeSupportDistress = filterDistressByMaterial(bridgePrimaryDistressFields, assessment)
  const bridgeWalkwayDistress = filterDistressByMaterial(bridgeSecondaryDistressFields, assessment)
  const deckFloorDistress = filterDistressByMaterial(deckPrimaryDistressFields, assessment)
  const deckRailingDistress = filterDistressByMaterial(deckSecondaryDistressFields, assessment)
  const retainingDistress = filterDistressByMaterial(retainingDistressFields, assessment)

  const isTrailOrRoad = assetType === 'trails' || assetType === 'roads'

  return (
    <form className="assessment-form" onSubmit={onSubmit} key={assetId}>
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">CONDITION REVIEW</p>
          <h1>Asset assessment</h1>
        </div>
        <span className="demo-badge">DEMO</span>
      </div>
      <p className="form-helper">Record asset presence, primary characteristics, safety hazards, graffiti, and field notes.</p>

      {/* Global Asset Present */}
      <div className="distress-fields">
        <label className="distress-field">
          <span>
            Asset Present
            <span className="required-asterisk">*</span>
          </span>
          <span className={`select-wrap${validationErrors.includes('Asset Present') ? ' select-wrap--error' : ''}`}>
            <select
              value={assessment['Asset Present'] ?? ''}
              onChange={(event) => onChange('Asset Present', event.target.value)}
              className={!assessment['Asset Present'] ? 'select--empty' : ''}
              style={{ color: assessment['Asset Present'] ? '#20342f' : '#9aa79f' }}
            >
              <option value="" style={{ color: '#9aa79f' }}>No value</option>
              {assetPresenceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <InfraSelectChevron />
          </span>
          {validationErrors.includes('Asset Present') && <span className="field-error-text">Required</span>}
        </label>
      </div>

      {isPresent && (
        <>
          {/* STAIRS */}
          {assetType === 'stairs' && (
            <section className="assessment-section component-section">
              <h2>Primary Characteristics</h2>
              <div className="distress-fields">
                {stairsPrimaryFields.map((field) => {
                  const key = field.fieldKey ?? field.label
                  return (
                    <InfraAttributeInput
                      key={key}
                      field={field}
                      value={assessment[key] ?? ''}
                      onChange={onChange}
                      hasError={validationErrors.includes(key)}
                    />
                  )
                })}
              </div>
            </section>
          )}

          {/* CURBING */}
          {assetType === 'curbGutter' && (
            <>
              <section className="assessment-section component-section">
                <h2>Primary Characteristics</h2>
                <div className="distress-fields">
                  {curbPrimaryFields.map((field) => {
                    const key = field.fieldKey ?? field.label
                    return (
                      <InfraAttributeInput
                        key={key}
                        field={field}
                        value={assessment[key] ?? ''}
                        onChange={onChange}
                        hasError={validationErrors.includes(key)}
                      />
                    )
                  })}
                </div>
              </section>

              <section className="assessment-section component-section">
                <h2>Curbing Condition (Primary Characteristics)</h2>
                <div className="distress-fields">
                  {curbConditionFields.map((field) => {
                    const key = field.fieldKey ?? field.label
                    return (
                      <InfraAttributeInput
                        key={key}
                        field={field}
                        value={assessment[key] ?? ''}
                        onChange={onChange}
                        hasError={validationErrors.includes(key)}
                      />
                    )
                  })}
                  <InfraAnyDistressSelect
                    value={assessment['Any Distress?'] ?? ''}
                    onChange={(val) => onChange('Any Distress?', val)}
                    hasError={validationErrors.includes('Any Distress?')}
                  />
                </div>

                {assessment['Any Distress?'] === 'Yes' && (
                  <section className="assessment-section component-section">
                    <h2>Primary Distress</h2>
                    {curbPrimaryDistress.length > 0 ? (
                      <>
                        <p className="field-helper distress-reminder">Major Affect Stability or Function.</p>
                        <div className="distress-fields component-distress-fields">
                          <InfraDistressFieldList
                            fields={curbPrimaryDistress}
                            assessment={assessment}
                            onChange={onChange}
                          />
                        </div>
                      </>
                    ) : (
                      <p className="field-helper distress-reminder">Select a material with defined distress types above.</p>
                    )}
                  </section>
                )}
              </section>
            </>
          )}

          {/* BRIDGES / BOARDWALKS */}
          {assetType === 'bridgesBoardwalks' && (
            <>
              <section className="assessment-section component-section">
                <h2>Primary Characteristics (Base Support)</h2>
                <div className="distress-fields">
                  {bridgePrimaryFields.map((field) => {
                    const key = field.fieldKey ?? field.label
                    return (
                      <InfraAttributeInput
                        key={key}
                        field={field}
                        value={assessment[key] ?? ''}
                        onChange={onChange}
                        hasError={validationErrors.includes(key)}
                      />
                    )
                  })}
                  <InfraAnyDistressSelect
                    value={assessment['Any Distress? (support)'] ?? ''}
                    onChange={(val) => onChange('Any Distress? (support)', val)}
                    hasError={validationErrors.includes('Any Distress? (support)')}
                  />
                </div>

                {assessment['Any Distress? (support)'] === 'Yes' && (
                  <section className="assessment-section component-section">
                    <h2>Primary Distress</h2>
                    <p className="field-helper distress-reminder">Major Affect Stability or Function.</p>
                    <div className="distress-fields component-distress-fields">
                      <InfraDistressFieldList
                        fields={bridgeSupportDistress}
                        assessment={assessment}
                        onChange={onChange}
                      />
                    </div>
                  </section>
                )}
              </section>

              <section className="assessment-section component-section">
                <h2>Secondary Characteristics (Walkway and Railing)</h2>
                <div className="distress-fields">
                  {bridgeSecondaryFields.map((field) => {
                    const key = field.fieldKey ?? field.label
                    return (
                      <InfraAttributeInput
                        key={key}
                        field={field}
                        value={assessment[key] ?? ''}
                        onChange={onChange}
                        hasError={validationErrors.includes(key)}
                      />
                    )
                  })}
                  <InfraAnyDistressSelect
                    value={assessment['Any Distress? (walkway)'] ?? ''}
                    onChange={(val) => onChange('Any Distress? (walkway)', val)}
                    hasError={validationErrors.includes('Any Distress? (walkway)')}
                  />
                </div>

                {assessment['Any Distress? (walkway)'] === 'Yes' && (
                  <section className="assessment-section component-section">
                    <h2>Secondary Distress</h2>
                    <p className="field-helper distress-reminder">Major Affect Stability or Function.</p>
                    <div className="distress-fields component-distress-fields">
                      <InfraDistressFieldList
                        fields={bridgeWalkwayDistress}
                        assessment={assessment}
                        onChange={onChange}
                      />
                    </div>
                  </section>
                )}
              </section>
            </>
          )}

          {/* DECKS / RAISED PLATFORMS */}
          {assetType === 'deskRaisedPlatforms' && (
            <>
              <section className="assessment-section component-section">
                <h2>Primary Characteristics (Floor/Structures)</h2>
                <div className="distress-fields">
                  {deckPrimaryFields.map((field) => {
                    const key = field.fieldKey ?? field.label
                    return (
                      <InfraAttributeInput
                        key={key}
                        field={field}
                        value={assessment[key] ?? ''}
                        onChange={onChange}
                        hasError={validationErrors.includes(key)}
                      />
                    )
                  })}
                  <InfraAnyDistressSelect
                    value={assessment['Any Distress? (floor)'] ?? ''}
                    onChange={(val) => onChange('Any Distress? (floor)', val)}
                    hasError={validationErrors.includes('Any Distress? (floor)')}
                  />
                </div>

                {assessment['Any Distress? (floor)'] === 'Yes' && (
                  <section className="assessment-section component-section">
                    <h2>Primary Distress</h2>
                    <p className="field-helper distress-reminder">Major Affect Stability or Function.</p>
                    <div className="distress-fields component-distress-fields">
                      <InfraDistressFieldList
                        fields={deckFloorDistress}
                        assessment={assessment}
                        onChange={onChange}
                      />
                    </div>
                  </section>
                )}
              </section>

              <section className="assessment-section component-section">
                <h2>Secondary Characteristics (Railing)</h2>
                <div className="distress-fields">
                  {deckSecondaryFields.map((field) => {
                    const key = field.fieldKey ?? field.label
                    return (
                      <InfraAttributeInput
                        key={key}
                        field={field}
                        value={assessment[key] ?? ''}
                        onChange={onChange}
                        hasError={validationErrors.includes(key)}
                      />
                    )
                  })}
                  <InfraAnyDistressSelect
                    value={assessment['Any Distress? (railing)'] ?? ''}
                    onChange={(val) => onChange('Any Distress? (railing)', val)}
                    hasError={validationErrors.includes('Any Distress? (railing)')}
                  />
                </div>

                {assessment['Any Distress? (railing)'] === 'Yes' && (
                  <section className="assessment-section component-section">
                    <h2>Secondary Distress</h2>
                    <p className="field-helper distress-reminder">Major Affect Stability or Function.</p>
                    <div className="distress-fields component-distress-fields">
                      <InfraDistressFieldList
                        fields={deckRailingDistress}
                        assessment={assessment}
                        onChange={onChange}
                      />
                    </div>
                  </section>
                )}
              </section>
            </>
          )}

          {/* OPEN SPACE STRUCTURES */}
          {assetType === 'openSpaceStructures' && (
            <>
              <section className="assessment-section component-section">
                <h2>Primary Characteristics</h2>
                <div className="distress-fields">
                  {openSpaceStructuresPrimaryFields.map((field) => {
                    const key = field.fieldKey ?? field.label
                    return (
                      <InfraAttributeInput
                        key={key}
                        field={field}
                        value={assessment[key] ?? ''}
                        onChange={onChange}
                        hasError={validationErrors.includes(key)}
                      />
                    )
                  })}
                </div>
              </section>

              <OpenSpaceStructuresConditionSection
                assessment={assessment}
                onChange={onChange}
                validationErrors={validationErrors}
              />
            </>
          )}

          {/* PADS */}
          {assetType === 'pads' && (
            <>
              <section className="assessment-section component-section">
                <h2>Primary Characteristics</h2>
                <div className="distress-fields">
                  {padPrimaryFields.map((field) => {
                    const key = field.fieldKey ?? field.label
                    return (
                      <InfraAttributeInput
                        key={key}
                        field={field}
                        value={assessment[key] ?? ''}
                        onChange={onChange}
                        hasError={validationErrors.includes(key)}
                      />
                    )
                  })}
                  <InfraAnyDistressSelect
                    value={assessment['Any Distress?'] ?? ''}
                    onChange={(val) => onChange('Any Distress?', val)}
                    hasError={validationErrors.includes('Any Distress?')}
                  />
                </div>
              </section>

              {assessment['Any Distress?'] === 'Yes' && (
                <SurfaceDistressSection
                  title="Pad Distress"
                  assessment={assessment}
                  onChange={onChange}
                  validationErrors={validationErrors}
                />
              )}
            </>
          )}

          {/* RETAINING STRUCTURES */}
          {assetType === 'retainingStructures' && (
            <section className="assessment-section component-section">
              <h2>Primary Characteristics</h2>
              <div className="distress-fields">
                {retainingPrimaryFields.map((field) => {
                  const key = field.fieldKey ?? field.label
                  return (
                    <InfraAttributeInput
                      key={key}
                      field={field}
                      value={assessment[key] ?? ''}
                      onChange={onChange}
                      hasError={validationErrors.includes(key)}
                    />
                  )
                })}
                <InfraAnyDistressSelect
                  value={assessment['Any Distress?'] ?? ''}
                  onChange={(val) => onChange('Any Distress?', val)}
                  hasError={validationErrors.includes('Any Distress?')}
                />
              </div>

              {assessment['Any Distress?'] === 'Yes' && (
                <section className="assessment-section component-section">
                  <h2>Primary Distress</h2>
                  <p className="field-helper distress-reminder">Major Affect Stability or Function.</p>
                  <div className="distress-fields component-distress-fields">
                    <InfraDistressFieldList
                      fields={retainingDistress}
                      assessment={assessment}
                      onChange={onChange}
                    />
                  </div>
                </section>
              )}
            </section>
          )}

          {/* TRAILS & ROADS */}
          {isTrailOrRoad && (
            <>
              <section className="assessment-section component-section">
                <h2>Primary Characteristics</h2>
                <div className="distress-fields">
                  {(assetType === 'trails' ? trailPrimaryFields : roadPrimaryFields).map((field) => {
                    const key = field.fieldKey ?? field.label
                    return (
                      <InfraAttributeInput
                        key={key}
                        field={field}
                        value={assessment[key] ?? ''}
                        onChange={onChange}
                        hasError={validationErrors.includes(key)}
                      />
                    )
                  })}
                </div>
              </section>

              <SurfaceDistressSection
                title={assetType === 'trails' ? 'Trail Distress' : 'Road Distress'}
                assessment={assessment}
                onChange={onChange}
                validationErrors={validationErrors}
              />
            </>
          )}

          {/* Global Graffiti & Hazards Reporting */}
          <section className="assessment-section component-section">
            <h2>Graffiti and Hazards Reporting</h2>
            <div className="distress-fields">
              <label className="distress-field">
                <span>
                  Any Safety Hazards
                  <span className="required-asterisk">*</span>
                </span>
                <span className={`select-wrap${validationErrors.includes('Any Safety Hazards') ? ' select-wrap--error' : ''}`}>
                  <select
                    value={assessment['Any Safety Hazards'] ?? ''}
                    onChange={(event) => onChange('Any Safety Hazards', event.target.value)}
                    className={!assessment['Any Safety Hazards'] ? 'select--empty' : ''}
                    style={{ color: assessment['Any Safety Hazards'] ? '#20342f' : '#9aa79f' }}
                  >
                    <option value="" style={{ color: '#9aa79f' }}>No value</option>
                    {safetyHazardOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <InfraSelectChevron />
                </span>
                {validationErrors.includes('Any Safety Hazards') && <span className="field-error-text">Required</span>}
              </label>

              <label className="distress-field">
                <span>
                  Graffiti Present
                  <span className="required-asterisk">*</span>
                </span>
                <span className={`select-wrap${validationErrors.includes('Graffiti Present') ? ' select-wrap--error' : ''}`}>
                  <select
                    value={assessment['Graffiti Present'] ?? ''}
                    onChange={(event) => onChange('Graffiti Present', event.target.value)}
                    className={!assessment['Graffiti Present'] ? 'select--empty' : ''}
                    style={{ color: assessment['Graffiti Present'] ? '#20342f' : '#9aa79f' }}
                  >
                    <option value="" style={{ color: '#9aa79f' }}>No value</option>
                    {graffitiOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <InfraSelectChevron />
                </span>
                {validationErrors.includes('Graffiti Present') && <span className="field-error-text">Required</span>}
              </label>
            </div>
          </section>
        </>
      )}

      {/* Field Notes */}
      <section className="assessment-section component-section">
        <h2>Field Notes</h2>
        <label className="distress-field" htmlFor={`infra-field-notes-${assetId}`}>
          <textarea
            id={`infra-field-notes-${assetId}`}
            className="assessment-text-input assessment-text-input--textarea"
            value={assessment['Field Notes'] ?? ''}
            maxLength={100}
            onChange={(event) => onChange('Field Notes', event.target.value)}
            placeholder="Record any field notes or observations here..."
          />
          <small className="field-helper">{(assessment['Field Notes'] ?? '').length}/100 characters</small>
        </label>
      </section>

      {showValidationAlert && validationErrors.length > 0 && (
        <div className="validation-alert" role="alert">
          <div className="validation-alert-header">
            <span className="validation-alert-icon" aria-hidden="true">⚠️</span>
            <strong>Mandatory fields required</strong>
          </div>
          <p>
            Please complete all required fields marked with <span className="required-asterisk">*</span> before saving draft:
          </p>
          <ul className="validation-alert-list">
            {validationErrors.map((key) => (
              <li key={key}>{(validationLabels[key] ?? key).replace(/_/g, ' ')}</li>
            ))}
          </ul>
        </div>
      )}

      <button className={`save-button${isSaved ? ' save-button--saved' : ''}`} type="submit">
        {isSaved ? '✓  Draft saved for this session' : 'Save assessment draft'}
      </button>
    </form>
  )
}