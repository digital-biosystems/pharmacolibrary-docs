<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01A&quot;,&quot;href&quot;:&quot;atc/L01A.md&quot;},{&quot;label&quot;:&quot;busulfan&quot;}]"></div>

# busulfan

- **generic name:** busulfan
- **ATC codes:** `L01AB01`
- **DrugBank:** [DB01008](https://go.drugbank.com/drugs/DB01008) · **PubChem:** [CID 2478](https://pubchem.ncbi.nlm.nih.gov/compound/2478)
- **molar mass:** 246.302 g/mol (C6H14O6S2) — DrugBank
- **groups:** approved, investigational

## About

Busulfan is an alkyl sulfonate antineoplastic drug used to treat leukemias, polycythemia vera, myelofibrosis, and lymphoma. It is given orally or intravenously; oral absorption is good. Blood levels are routinely measured to guide dosing. It is authorized in the European Union for hematopoietic stem cell transplantation.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q348922](https://www.wikidata.org/wiki/Q348922), [Wikipedia](https://en.wikipedia.org/wiki/Busulfan?oldid=1378469078) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification, the EMA medicines list and the Pharmacolibrary list of drugs whose blood levels are measured; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| busulfan | parent | 246.302 | C6H14O6S2 | DrugBank | [2478](https://pubchem.ncbi.nlm.nih.gov/compound/2478) | Algharably_2025_PAGE, Sakran_2025_PAGE, Yang_2025_PAGE_2 |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Yang_2025_PAGE_2 · CL</text><circle cx="321.9" cy="30.0" r="4" fill="#78909c"><title>Yang_2025_PAGE_2 · CL: 5.67 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Sakran_2025_PAGE · CL</text><circle cx="373.6" cy="46.0" r="4" fill="#78909c"><title>Sakran_2025_PAGE · CL: 11.2 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Yang_2025_PAGE_2 · V</text><circle cx="281.0" cy="30.0" r="4" fill="#78909c"><title>Yang_2025_PAGE_2 · V: 18.2 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Sakran_2025_PAGE · V1</text><circle cx="431.9" cy="46.0" r="4" fill="#78909c"><title>Sakran_2025_PAGE · V1: 49.1 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Sakran_2025_PAGE_reference](drugs/drug_busulfan/Busulfan_Sakran2025_reference.md) | — | 2-compartment (no model) | 5 | Razan Sakran et al., Personalizing Busulfan Exposure in Hema…, PAGE (2025) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Yang_2025_PAGE_2_reference](drugs/drug_busulfan/Busulfan_Yang2025_reference.md) | — | 1-compartment (no model) | 2 | Tianwu Yang et al., Development of A Population Pharmacokin…, PAGE (2025) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Algharably_2025_PAGE_reference](drugs/drug_busulfan/Busulfan_Algharably2025_reference.md) | — | 2-compartment (no model) | 4 | Engi Algharably et al., Population Pharmacokinetics of Busulfan…, PAGE (2025) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Lawson_2022_reference](drugs/drug_busulfan/Busulfan_Lawson2022_reference.md) | — | 1-compartment (no model) | 0 | Lawson R et al., Population pharmacokinetic model for on…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12809](https://doi.org/10.1002/psp4.12809) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Mao_2025_PAGE_reference](drugs/drug_busulfan/Busulfan_Mao2025_reference.md) | — | general linear (no model) | 0 | Junjun Mao et al., A Semi-Mechanistic Model with Glutathio…, PAGE (2025) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Philippe_2019_VOD](drugs/drug_busulfan/pd_Philippe_2019_VOD.md) | Veno-occlusive disease ← busulfan · stimulation effect | — | Philippe M et al., Maximal concentration of intravenous bu…, Bone marrow transplantation (2019) | [10.1038/s41409-018-0281-7](https://doi.org/10.1038/s41409-018-0281-7) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **CYP2C9** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Uppugunduri_2017](drugs/drug_busulfan/pgx_Uppugunduri_2017_CYP2C9_safety.md) | Uppugunduri CRS et al., The Association of Combined GSTM1 and C…, Frontiers in pharmacology (2017) | [10.3389/fphar.2017.00451](https://doi.org/10.3389/fphar.2017.00451) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **GSTA1** | `Q22` · CL | metabolism | [Ansari_2017](drugs/drug_busulfan/pgx_Ansari_2017_GSTA1_Q22.md) | Ansari M et al., GSTA1 diplotypes affect busulfan cleara…, Oncotarget (2017) | [10.18632/oncotarget.20310](https://doi.org/10.18632/oncotarget.20310) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **GSTM1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Ansari_2017](drugs/drug_busulfan/pgx_Ansari_2017_GSTM1_Q100.md) | Ansari M et al., GSTA1 diplotypes affect busulfan cleara…, Oncotarget (2017) | [10.18632/oncotarget.20310](https://doi.org/10.18632/oncotarget.20310) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **GSTP1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Ansari_2017](drugs/drug_busulfan/pgx_Ansari_2017_GSTP1_Q100.md) | Ansari M et al., GSTA1 diplotypes affect busulfan cleara…, Oncotarget (2017) | [10.18632/oncotarget.20310](https://doi.org/10.18632/oncotarget.20310) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **GSTA1** | `Q22` · CL | metabolism | [Ben_2024](drugs/drug_busulfan/pgx_Ben_2024_GSTA1_Q22.md) | Ben Hassine K et al., Pharmacokinetic Modeling and Simulation…, Transplantation and cellula… (2024) | [10.1016/j.jtct.2023.12.003](https://doi.org/10.1016/j.jtct.2023.12.003) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **GSTA1** | `Q88` · AUC | metabolism | [Seydoux_2023](drugs/drug_busulfan/pgx_Seydoux_2023_GSTA1_Q88.md) | Seydoux C et al., Effect of pharmacokinetics and pharmaco…, Bone marrow transplantation (2023) | [10.1038/s41409-023-01963-z](https://doi.org/10.1038/s41409-023-01963-z) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **GSTM1** | `Q22` · CL | formation | [Uppugunduri_2017](drugs/drug_busulfan/pgx_Uppugunduri_2017_GSTM1_Q22.md) | Uppugunduri CRS et al., The Association of Combined GSTM1 and C…, Frontiers in pharmacology (2017) | [10.3389/fphar.2017.00451](https://doi.org/10.3389/fphar.2017.00451) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 02:04 | 0:32 | 2/3/0 | 1/0/0 | 1/0/6 | 19,074/5,708 | einfracz / qwen3.8-27b | 8 | 2/8 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 268 matched, 69 returned
- **screened:** 6  ·  **relevant:** 6
- **records:** 5  ·  extracted 2  ·  needs review 0  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_8 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Algharably_2025_PAGE.pdf` | Engi Algharably et al., Population Pharmacokinetics of Busulfan…, PAGE (2025) | popPK | 10 |  |  | The paper reports a population PK model for busulfan with specific typical parameter values (V1, V2, Cl, Q) for a pediatric cohort. |
| `Admiraal_2014.pdf` | Admiraal R et al., Towards evidence-based dosing regimens…, Archives of disease in chil… (2014) | pd | 5 | [10.1136/archdischild-2013-303721](https://doi.org/10.1136/archdischild-2013-303721) | [24356807](https://www.ncbi.nlm.nih.gov/pubmed/24356807) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Bartelink_2025.pdf` | Bartelink IH et al., Optimizing Allogeneic Hematopoietic Cel…, Transplantation and cellula… (2025) | pd | 5 | [10.1016/j.jtct.2025.07.008](https://doi.org/10.1016/j.jtct.2025.07.008) | [40759455](https://www.ncbi.nlm.nih.gov/pubmed/40759455) | metadata signals extractable PD data (PK/PD) |
| `Dalal_2010.pdf` | Dalal J et al., Busulfan in children: impact of develop…, Pediatric blood & cancer (2010) | pd | 5 | [10.1002/pbc.22296](https://doi.org/10.1002/pbc.22296) | [19953643](https://www.ncbi.nlm.nih.gov/pubmed/19953643) | metadata signals extractable PD data (exposure-response) |
| `Freise_2008.pdf` | Freise KJ et al., Pharmacodynamic modeling of the effect…, Journal of pharmacokinetics… (2008) | pd | 4 | [10.1007/s10928-008-9100-x](https://doi.org/10.1007/s10928-008-9100-x) | [18937059](https://www.ncbi.nlm.nih.gov/pubmed/18937059) | metadata signals extractable PD data (Pharmacodynamicmodel) |
| `Tessaro_2015.pdf` | Tessaro I et al., Transferability and inter-laboratory va…, Reproductive toxicology (El… (2015) | pd | 4 | [10.1016/j.reprotox.2015.01.001](https://doi.org/10.1016/j.reprotox.2015.01.001) | [25625651](https://www.ncbi.nlm.nih.gov/pubmed/25625651) | metadata signals extractable PD data (EC50) |
| `ten_2013.pdf` | ten Brink MH et al., Effect of genetic variants GSTA1 and CY…, Pharmacogenomics (2013) | pgx | 8 | [10.2217/pgs.13.159](https://doi.org/10.2217/pgs.13.159) | [24192117](https://www.ncbi.nlm.nih.gov/pubmed/24192117) | metadata signals extractable PGX data (CYP39A1, PK/PD-context) |
| `Dunn_2022.pdf` | Dunn A et al., Characterization of drug-drug interacti…, British journal of clinical… (2022) | pgx | 7 | [10.1111/bcp.15151](https://doi.org/10.1111/bcp.15151) | [34799882](https://www.ncbi.nlm.nih.gov/pubmed/34799882) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-07 02:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Admiraal_2014 | irrelevant | 0 | 0 | no_text gate: only 119 chars of text extracted (&lt; 400) |
| PD | Admiraal_2014 | not_relevant | 0 | 0 | The provided text is only a title and does not contain the full text or any numeric PD parameters, curves, or model results for busulfan. |
| popPK | Bartelink_2016 | relevant | 8 | 1 | The study discusses busulfan pharmacokinetics and AUC targets but reports clinical outcomes and exposure ranges rather than specific numeric values for PK parameters like CL or V. |
| popPK | Bartelink_2025 | irrelevant | 0 | 0 | no_text gate: only 88 chars of text extracted (&lt; 400) |
| PD | Bartelink_2025 | not_relevant | 0 | 0 | The provided text is only a title and does not contain the full text or any numeric PD parameters, curves, or model results. |
| popPK | Bognàr_2024 | irrelevant | 3 | 2 | The paper uses a pre-validated population PK model to estimate exposure (AUC) for clinical outcome analysis but does not report new PK parameter estimates (CL, V, etc.) in the provided evidence. |
| PGx | Bradford_2020 | not_relevant | 5 | 2 | The study analyzed GST genotypes associated with busulfan metabolism but explicitly states that no single genetic finding predicted rapid versus slow clearance, reporting only the absence of a significant pharmacogenomic association. |
| PGx | Castelli_2024 | not_relevant | 0 | 0 | The paper is a case series describing clinical management of lung injury and does not report quantitative pharmacokinetic or pharmacodynamic data linked to specific gene variants. |
| popPK | Dalal_2010 | irrelevant | 0 | 0 | no_text gate: only 83 chars of text extracted (&lt; 400) |
| PD | Dalal_2010 | not_relevant | 0 | 0 | The provided text contains only the title of the paper and lacks the full text, abstract, or data required to determine if numeric PD parameters or exposure-response relationships are reported. |
| PGx | Dunn_2022 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (concomitant medications) rather than pharmacogenomic variants or genotypes. |
| PGx | Fishleder_1992 | not_relevant | 0 | 0 | The paper reports the incidence of mixed chimerism (a clinical outcome/safety parameter) but does not analyze the impact of gene variants on pharmacokinetic or pharmacodynamic parameters of busulfan. |
| popPK | Freise_2008 | irrelevant | 0 | 0 | no_text gate: only 111 chars of text extracted (&lt; 400) |
| PD | Freise_2008 | not_relevant | 0 | 0 | The paper discusses general pharmacodynamic modeling of cellular lifespan and environmental effects, but does not mention busulfan or provide any specific exposure-response data for it. |
| PGx | Goekkurt_2007 | not_relevant | 2 | 2 | The study reports associations between MTHFR/GST variants and clinical liver toxicity outcomes (bilirubin levels, SOS occurrence) rather than specific pharmacokinetic or pharmacodynamic parameters of busulfan itself. |
| PGx | Gomez-Ospina_2025 | not_relevant | 0 | 0 | The study focuses on gene therapy for Gaucher disease and only uses busulfan as a myeloablative conditioning agent without analyzing its pharmacokinetics or pharmacodynamics. |
| popPK | Gu_2018 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity assay using 30 compounds including busulfan as a test compound, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| PD | Gu_2018 | not_relevant | 0 | 0 | The paper reports in vitro cytotoxicity (EC20) for busulfan, which is a pharmacological potency metric, not a pharmacodynamic (exposure-response) relationship in a biological system or patient population. |
| popPK | He_2025 | relevant | 5 | 0 | The paper describes a population pharmacokinetic model for busulfan, but the specific numeric parameter estimates (CL, V, etc.) are not listed in the provided abstract or evidence text. |
| popPK | Hendricks_1991 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for hepsulfam, not busulfan, which is only mentioned as a structural comparator. |
| popPK | Joerger_2012 | irrelevant | 1 | 0 | The paper is a review article discussing covariate modeling in general and mentions busulfan as an example, but it does not present original quantitative disposition parameters or specific numeric values for busulfan in the provided text. |
| PGx | Joerger_2012 | not_relevant | 2 | 0 | This is a general review article about covariate pharmacokinetic modeling methods; it does not present new quantitative pharmacogenomic findings specifically for busulfan. |
| PGx | Kiladjian_2024 | not_relevant | 0 | 0 | The paper describes a clinical trial for ropeginterferon alfa-2b and makes no mention of pharmacogenomic effects on the PK/PD of busulfan. |
| PGx | Kwiatkowski_2024 | not_relevant | 0 | 0 | The paper reports outcomes of gene therapy for beta-thalassemia and mentions busulfan conditioning, but does not analyze the impact of gene variants on busulfan pharmacokinetics or pharmacodynamics. |
| PGx | Law_2012 | not_relevant | 0 | 0 | The paper reports clinical outcomes of a conditioning regimen in HSCT but contains no data on pharmacogenomic variants affecting busulfan PK or PD parameters. |
| PGx | Locatelli_2022 | not_relevant | 0 | 0 | The paper reports on a gene therapy efficacy study where busulfan was used for myeloablation, but it does not investigate how specific genetic variants affect busulfan's pharmacokinetics or pharmacodynamics. |
| PGx | Lum_2026 | not_relevant | 1 | 2 | The paper studies the drug treosulfan, not busulfan, and does not report pharmacokinetic or pharmacodynamic parameters of busulfan. |
| popPK | Mahmood_2020 | irrelevant | 1 | 0 | This is a methodological study on extrapolating clearance that uses busulfan only as one of ten test cases, and no specific numeric busulfan parameter values (CL, V, etc.) are provided in the evidence. |
| PD | Mahmood_2020 | not_relevant | 0 | 0 | The paper focuses on pharmacokinetic (clearance) maturation and allometric scaling models, not pharmacodynamic (exposure-response or dose-response) relationships. |
| popPK | McCune_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of fludarabine (lymphosuppression), and busulfan is only mentioned as a co-administered conditioning agent without specific busulfan PK parameters being reported. |
| PGx | McCune_2023 | not_relevant | 0 | 0 | The study predicts busulfan clearance using endogenous metabolomic compounds (pharmacometabolomics) and explicitly argues against using pharmacogenomics for dosing, reporting no gene variant effects. |
| popPK | Migliavacca_2024 | irrelevant | 0 | 0 | The paper is a clinical safety and efficacy study for gene therapy in ADA-SCID patients and does not report quantitative pharmacokinetic parameters for busulfan. |
| PGx | Mirza_2025 | not_relevant | 0 | 0 | The paper reports clinical outcomes and adverse events of gene therapy using busulfan conditioning but does not analyze the impact of specific gene variants on busulfan pharmacokinetics or pharmacodynamics. |
| PGx | Paioli_2014 | not_relevant | 0 | 0 | The paper examines the influence of sex and age (clinical/demographic factors) on toxicity, not gene variants or pharmacogenomic effects on busulfan PK/PD. |
| popPK | Philippe_2019 | relevant | 6 | 0 | The paper reports a pharmacokinetic-pharmacodynamic analysis of busulfan in humans and mentions estimated PK parameters (Cmax, AUC), but the specific numeric parameter values (mean population estimates, clearance, volume) are not provided in the evidence text. |
| popPK | Porta-Oltra_2021 | irrelevant | 1 | 0 | The paper is a non-systematic review that mentions busulfan only to state that personalized treatment yields similar benefit rates, without reporting any specific quantitative pharmacokinetic parameters for the drug. |
| PD | Porta-Oltra_2021 | not_relevant | 1 | 0 | The paper is a non-systematic literature review that qualitatively mentions busulfan in the context of therapeutic personalization but does not report specific numeric PD parameters or concentration-effect curves for busulfan. |
| PGx | Remy_2021 | not_relevant | 0 | 0 | The study reports that sickle cell disease does not significantly affect busulfan clearance and controls for GSTA1 polymorphisms, but it does not report a pharmacogenomic effect (genotype-dependent change) of busulfan. |
| popPK | Sakran_2026_PAGE | relevant | 9 | 0 | The paper describes the development of a one-compartment population pharmacokinetic model for busulfan in humans, but the specific quantitative parameter values (e.g., CL, V, Q, ka) are not explicitly stated in the text, appearing only as simulation outputs or implied within the dosing nomogram. |
| PGx | Sun_2020 | not_relevant | 2 | 5 | The study explicitly concludes that GSTA1 genotype is not a clinically relevant predictive factor for busulfan clearance, accounting for only 1.1% of variability. |
| PGx | Sweiss_2019 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (busulfan and blinatumomab) mediated by cytokine-induced CYP3A4 suppression, not a pharmacogenomic effect driven by a specific gene variant or genotype. |
| popPK | Takahashi_2022 | relevant | 10 | 2 | The paper describes a population pharmacokinetic model for busulfan in humans, but the specific numeric parameter values (clearance estimates, etc.) are not present in the provided text. |
| popPK | Takahashi_2023 | irrelevant | 3 | 3 | The paper is a systematic review and simulation study that summarizes general model characteristics and reports median variabilities, but it does not provide the specific primary quantitative parameter estimates (e.g., mean CL, V, Ka) from an original population pharmacokinetic analysis required for extraction. |
| PGx | Takahashi_2023 | not_relevant | 5 | 2 | The paper is a systematic review that identifies GSTA1 as a common covariate in 15% of models but does not report specific fitted effect sizes or quantitative pharmacogenomic data for busulfan. |
| popPK | Tessaro_2015 | irrelevant | 0 | 0 | no_text gate: only 108 chars of text extracted (&lt; 400) |
| PD | Tessaro_2015 | not_relevant | 0 | 0 | The paper focuses on the transferability of an in vitro bovine oocyte fertilization test and does not report any pharmacodynamic or exposure-response data for busulfan. |
| PGx | Thompson_2018 | not_relevant | 0 | 0 | The paper reports efficacy outcomes for gene therapy in thalassemia but does not report any pharmacogenomic effects on the PK or PD of busulfan. |
| PGx | Uppugunduri_2017 | not_relevant | 5 | 5 | The study reports an association between genotypes and a clinical toxicity (hemorrhagic cystitis) and a metabolite level (sulfolane), but it does not provide quantitative fitted effect sizes for the pharmacokinetic or pharmacodynamic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbusulfan%5D&amp;body=Drug%3A%20busulfan%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_busulfan%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 02:03 UTC</sub>
