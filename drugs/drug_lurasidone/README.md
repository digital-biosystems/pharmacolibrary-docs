<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;lurasidone&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Lurasidone_Yang2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Yang_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lurasidone/Lurasidone_Yang2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# lurasidone

- **generic name:** lurasidone
- **ATC codes:** `N05AE05`
- **DrugBank:** [DB08815](https://go.drugbank.com/drugs/DB08815) · **PubChem:** [CID 213046](https://pubchem.ncbi.nlm.nih.gov/compound/213046)
- **molar mass:** 492.676 g/mol (C28H36N4O2S) — DrugBank

## About

Lurasidone is an atypical antipsychotic used to treat schizophrenia, bipolar depression, and other mood disorders. The medication is authorised in the European Union and has generic versions available in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q416992](https://www.wikidata.org/wiki/Q416992), [Wikipedia](https://en.wikipedia.org/wiki/Lurasidone?oldid=1372134771) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| lurasidone | parent | 492.676 | C28H36N4O2S | DrugBank | [213046](https://pubchem.ncbi.nlm.nih.gov/compound/213046) | Dai_2026, Yang_2026 |

## Start here

> **Yang_2026_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> hospitalised psychiatric patients (ICD-10 diagnoses; schizophrenia and bipolar disorder), n = 156. [Run it in the simulator](drugs/drug_lurasidone/Lurasidone_Yang2026_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_lurasidone/Lurasidone_Yang2026_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">100</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">1000</text><text x="184" y="34.0" font-size="11" text-anchor="end">Dai_2026 · CL/F</text><circle cx="371.5" cy="30.0" r="4" fill="#ef6c00"><title>Dai_2026 · CL/F: 330 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Yang_2026 · CL/F</text><circle cx="375.6" cy="46.0" r="4" fill="#78909c"><title>Yang_2026 · CL/F: 339 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Yang_2026_nlmixr2lib](drugs/drug_lurasidone/Lurasidone_Yang2026_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 3 | Yang Y et al., Impact of valproate co-medication and a…, Frontiers in pharmacology (2026) | [10.3389/fphar.2026.1810528](https://doi.org/10.3389/fphar.2026.1810528) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ final_model](drugs/drug_lurasidone/Lurasidone_Yang2026_final_model.md) | — | 1-compartment (no model) | 3 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ pop](drugs/drug_lurasidone/Lurasidone_Yang2026_pop.md) | — | 1-compartment (no model) | 3 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Dai_2026_reference](drugs/drug_lurasidone/Lurasidone_Dai2026_reference.md) | — | 1-compartment (no model) | 2 | Dai C et al., The impact of CYP3A4 rs2242480 on oral…, Journal of affective disord… (2026) | [10.1016/j.jad.2025.120588](https://doi.org/10.1016/j.jad.2025.120588) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ahadieh_2013_ACoP_PANSS_Total](drugs/drug_lurasidone/pd_Ahadieh_2013_ACoP_PANSS_Total.md) | Panss · inhibition effect | — | Sima Ahadieh et al., Longitudinal Model Based Meta Analysis… (2013) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Chapel_2012_PAGE_PANSS](drugs/drug_lurasidone/pd_Chapel_2012_PAGE_PANSS.md) | PANSS ← lurasidone · direct linear effect | — | S. Chapel et al., Dose-Response Model of Lurasidone Treat…, PAGE (2012) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Chapel_2013_PAGE_MADRS](drugs/drug_lurasidone/pd_Chapel_2013_PAGE_MADRS.md) | Montgomery-Asberg Depression Rating Scale ← dose · direct linear effect | — | Chapel S et al., Exposure-Efficacy Response Model of Lur…, PAGE (2013) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span> | [Zhuang_2023_Kv_current](drugs/drug_lurasidone/pd_Zhuang_2023_Kv_current.md) | Kv current ← lurasidone · direct sigmoid Emax (Hill) effect | — | Zhuang W et al., Lurasidone blocks the voltage-gated pot…, European journal of pharmac… (2023) | [10.1016/j.ejphar.2023.176005](https://doi.org/10.1016/j.ejphar.2023.176005) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Chapel_2012_PAGE_dropout](drugs/drug_lurasidone/pd_Chapel_2012_PAGE_dropout.md) | dropout ← lurasidone · time-to-event model | — | S. Chapel et al., Dose-Response Model of Lurasidone Treat…, PAGE (2012) | — |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=lurasidone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate, `ABCG2` substrate | not captured |
| distribution | blood-brain barrier | `ABCB1` substrate, `ABCG2` substrate | not captured |
| distribution | mammary gland | `ABCG2` substrate | not captured |
| distribution | placenta | `ABCB1` substrate | not captured |
| distribution | testis | `ABCB1` substrate, `ABCG2` substrate | not captured |
| metabolism | liver | `CYP3A4` substrate | not captured |
| metabolism | small intestine | `CYP3A4` substrate | not captured |
| excretion | kidney | `ABCB1` substrate | not captured |
| excretion | liver | `ABCB1` substrate, `ABCG2` substrate | not captured |

<sub>Actors without a tissue in the table: DRD2 (target), HTR2A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:52 | 0:01 | 2/2/0 | 5/0/0 | 0/0/0 | 2,550/36 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 4  ·  extracted 1  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chiu_2010_PAGE.pdf` | Y. Chiu et al., Population Pharmacokinetics of Lurasido…, PAGE (2010) | popPK | 8 |  |  | The paper describes a population PK study of lurasidone but the specific numeric parameter estimates (CL, V, etc.) are not present in the provided text, likely residing in the full poster or supplementary material. |

<sub>queue written 2026-12-08 03:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chiu_2010_PAGE | relevant | 8 | 0 | The paper describes a population PK study of lurasidone but the specific numeric parameter estimates (CL, V, etc.) are not present in the provided text, likely residing in the full poster or supplementary material. |
| PGx | Hu_2017 | not_relevant | 0 | 0 | The study evaluates PK parameters in a specific ethnic group (Chinese) but does not report specific gene variants, genotypes, or phenotypes influencing these parameters. |
| popPK | Meyer_2017 | irrelevant | 0 | 0 | This is a real-world weight-change (metabolic outcomes) study with no pharmacokinetic parameters for lurasidone. |
| popPK | Sözer_2025 | irrelevant | 3 | 8 | The study reports only non-compartmental AUC and Cmax values for a bioequivalence comparison, lacking the clearance, volume, or compartmental model parameters required for population-pharmacokinetic extraction. |
| PGx | Sözer_2025 | not_relevant | 0 | 0 | The paper reports a bioequivalence study comparing two formulations in healthy subjects and does not investigate the effect of gene variants, genotypes, or phenotypes on lurasidone pharmacokinetics or pharmacodynamics. |
| popPK | Yu_2025 | irrelevant | 2 | 0 | The study is a bioequivalence trial that reports ratio metrics and qualitative trends rather than specific quantitative disposition parameters (CL, V, Ka) for lurasidone, and no numeric values are present in the evidence. |
| PGx | Yu_2025 | not_relevant | 0 | 0 | The study evaluates bioequivalence of two formulations and the effect of food, containing no genetic or pharmacogenomic data. |
| popPK | Zhuang_2023 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lurasidone's effect on voltage-gated potassium channels in rabbit coronary arterial smooth muscle cells and reports no pharmacokinetic parameters. |
| PGx | Zhuang_2023 | not_relevant | 0 | 0 | The paper investigates the electrophysiological mechanism of lurasidone on potassium channels and does not report any pharmacogenomic interactions or changes in PK/PD parameters based on gene variants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blurasidone%5D&amp;body=Drug%3A%20lurasidone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lurasidone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 02:29 UTC</sub>
