import { Loading } from '../components/Loading'
import { NumberControl } from '../components/NumberControl'
import { Viewer } from '../scene/Viewer'
import {
    LADDER_REQUEST_FIELD_DEFINITIONS,
    PRODUCT_CATALOG,
    PRIMARY_PRODUCT_ID,
} from '../utils/constants'
import { useLadderConfigurator } from '../hooks/useLadderConfigurator'

export function LadderConfiguratorPage() {
    const {
        request,
        previewDimensions,
        previewMetrics,
        generationResponse,
        viewerUrl,
        isGenerating,
        errorMessage,
        isRequestValid,
        setFieldValue,
        resetConfig,
        generateModel,
        retryGenerate,
        reloadViewer,
    } = useLadderConfigurator()

    const activeProduct = PRODUCT_CATALOG.find((product) => product.id === PRIMARY_PRODUCT_ID)

    return (
        <div className="page-shell">
            <header className="hero-banner">
                <div className="hero-banner__copy">
                    <span className="eyebrow">Commercial configurator shell</span>
                    <h1>Parametric product preview and generation workspace.</h1>
                    <p>
                        This page remains ready for future product editing while the main app stays viewer-first
                        and lightweight.
                    </p>
                </div>

                <div className="hero-banner__meta">
                    <div className="meta-card">
                        <span className="meta-card__label">Active product</span>
                        <strong>{activeProduct?.name ?? 'Industrial Vertical Ladder'}</strong>
                        <p>{activeProduct?.description}</p>
                    </div>
                    <div className="meta-card meta-card--accent">
                        <span className="meta-card__label">Backend contract</span>
                        <strong>POST /generate</strong>
                        <p>Axios client, request types, and generation response handling are already wired.</p>
                    </div>
                </div>
            </header>

            <section className="catalog-strip" aria-label="Product roadmap">
                {PRODUCT_CATALOG.map((product) => (
                    <article
                        key={product.id}
                        className={`catalog-chip catalog-chip--${product.status}`}
                        aria-label={`${product.name} ${product.status}`}
                    >
                        <span>{product.name}</span>
                        <small>{product.status === 'active' ? 'Available now' : 'Planned'}</small>
                    </article>
                ))}
            </section>

            <main className="workspace-grid">
                <section className="panel panel--controls">
                    <div className="panel__header">
                        <div>
                            <span className="panel__eyebrow">Configuration</span>
                            <h2>Industrial Vertical Ladder</h2>
                        </div>
                        <button type="button" className="button button--ghost" onClick={resetConfig}>
                            Reset defaults
                        </button>
                    </div>

                    <div className="preview-metrics">
                        <div className="metric-card">
                            <span className="metric-card__label">Height</span>
                            <strong>{request.height} mm</strong>
                        </div>
                        <div className="metric-card">
                            <span className="metric-card__label">Width</span>
                            <strong>{request.width} mm</strong>
                        </div>
                        <div className="metric-card">
                            <span className="metric-card__label">Rungs</span>
                            <strong>{previewMetrics.rungCount}</strong>
                        </div>
                    </div>

                    <div className="field-grid">
                        {LADDER_REQUEST_FIELD_DEFINITIONS.map((field) => (
                            <NumberControl
                                key={field.key}
                                id={`ladder-${field.key}`}
                                label={field.label}
                                value={request[field.key]}
                                unit={field.unit}
                                description={field.description}
                                min={field.min}
                                max={field.max}
                                step={field.step}
                                onChange={(value) => setFieldValue(field.key, value)}
                            />
                        ))}
                    </div>

                    <div className="panel__actions">
                        <button
                            type="button"
                            className="button button--primary"
                            onClick={generateModel}
                            disabled={isGenerating || !isRequestValid}
                        >
                            {isGenerating ? <Loading label="Generating STEP" /> : 'Generate STEP'}
                        </button>
                        {errorMessage ? (
                            <button
                                type="button"
                                className="button button--ghost"
                                onClick={retryGenerate}
                                disabled={isGenerating}
                            >
                                Retry generation
                            </button>
                        ) : null}
                        <p className="panel__hint">
                            Preview dimensions: {previewDimensions.height.toFixed(2)} m tall,{' '}
                            {previewDimensions.width.toFixed(2)} m wide.
                        </p>
                    </div>

                    <div className="result-card" aria-live="polite">
                        <span className="result-card__label">Generation result</span>
                        {errorMessage ? (
                            <p className="result-card__error">{errorMessage}</p>
                        ) : generationResponse ? (
                            <p>
                                {generationResponse.status}: {generationResponse.step_file}
                            </p>
                        ) : (
                            <p>No model has been generated yet.</p>
                        )}
                    </div>
                </section>

                <section className="panel panel--viewer">
                    <div className="panel__header">
                        <div>
                            <span className="panel__eyebrow">3D Preview</span>
                            <h2>Three.js scene</h2>
                        </div>
                        <div className="panel__header-actions">
                            <button type="button" className="button button--ghost" onClick={reloadViewer}>
                                Reload model
                            </button>
                        </div>
                    </div>

                    {errorMessage ? <p className="viewer-message viewer-message--error">{errorMessage}</p> : null}
                    {generationResponse ? (
                        <p className="viewer-message viewer-message--success">
                            STEP: {generationResponse.step_file} | Viewer: {generationResponse.viewer_file}
                        </p>
                    ) : null}

                    <Viewer modelUrl={viewerUrl} onReloadModel={reloadViewer} />
                </section>
            </main>
        </div>
    )
}
