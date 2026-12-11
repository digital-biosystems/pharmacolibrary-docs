<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;Pibrentasvir&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Pibrentasvir_Thakre2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Thakre_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pibrentasvir/Pibrentasvir_Thakre2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pibrentasvir_Thakre2026_reference&quot;,&quot;label&quot;:&quot;Thakre_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pibrentasvir/Pibrentasvir_Thakre2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Pibrentasvir

- **generic name:** Pibrentasvir
- **ATC codes:** `J05AP57`
- **DrugBank:** [DB13878](https://go.drugbank.com/drugs/DB13878) · **PubChem:** [CID 58031952](https://pubchem.ncbi.nlm.nih.gov/compound/58031952)
- **molar mass:** 1113.201 g/mol (C57H65F5N10O8) — DrugBank
- **groups:** approved, investigational

## About

Pibrentasvir is a direct-acting antiviral used to treat hepatitis C. It is given orally. It is used in the United States and Europe as part of a combination therapy.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q39048005](https://www.wikidata.org/wiki/Q39048005), [Wikipedia](https://en.wikipedia.org/wiki/Pibrentasvir?oldid=1383462660) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| pibrentasvir | parent | 1113.2 | C57H65F5N10O8 | DrugBank | [58031952](https://pubchem.ncbi.nlm.nih.gov/compound/58031952) | Thakre_2026 |

## Start here

> **Thakre_2026_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> Chronic hepatitis C virus infection, genotypes 1-4 in the analysed patients (GT1 75.4%, GT2 4.0%, GT3 16.7%, GT4 4.0%); no cirrhosis; 3 patients (2.4%) HCV-HIV coinfected; 89.7% treatment naive., n = 126. [Run it in the simulator](drugs/drug_pibrentasvir/Pibrentasvir_Thakre2026_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_pibrentasvir/Pibrentasvir_Thakre2026_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Thakre_2026 · CL/F</text><circle cx="524.7" cy="30.0" r="4" fill="#ef6c00"><title>Thakre_2026 · CL/F: 90.42 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Thakre_2026 · CL/F</text><circle cx="524.7" cy="46.0" r="4" fill="#78909c"><title>Thakre_2026 · CL/F: 90.42 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Thakre_2026_nlmixr2lib](drugs/drug_pibrentasvir/Pibrentasvir_Thakre2026_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 5 | Thakre N et al., Population Pharmacokinetic Analysis of…, Clinical pharmacokinetics (2026) | [10.1007/s40262-026-01637-1](https://doi.org/10.1007/s40262-026-01637-1) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: parameters that differ from the nlmixr2lib model by more than 5%: ka; parameters in one model only: tlag; mod…</sub><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: nlmixr2lib_disagrees</sub><br><sub>blocking: T3_topology_template</sub> | [↳ reference](drugs/drug_pibrentasvir/Pibrentasvir_Thakre2026_reference.md) | ▶ model + simulator | 2-compartment, oral | 7 (+2 cov.) |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Ng_2017_HCV_replication](drugs/drug_pibrentasvir/pd_Ng_2017_HCV_replication.md) | HCV replication in replicon cells (luciferase reporter activity) ← pibrentasvir · direct sigmoid Emax (Hill) effect | — | Ng TI et al., Antimicrobial agents and ch… (2017) | [10.1128/AAC.02558-16](https://doi.org/10.1128/AAC.02558-16) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Oberoi_2020_QTcF](drugs/drug_pibrentasvir/pd_Oberoi_2020_QTcF.md) | time-matched, placebo-corrected, baseline-adjusted Fridericia-corrected QT interval ← pibrentasvir · direct linear effect | — | Oberoi RK et al., A Thorough QT Study of the Combination…, Clinical therapeutics (2020) | [10.1016/j.clinthera.2020.05.009](https://doi.org/10.1016/j.clinthera.2020.05.009) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Schnell_2018_EC50](drugs/drug_pibrentasvir/pd_Schnell_2018_EC50.md) | HCV replicon replication (luciferase reporter) inhibition by pibrentasvir in transient replicon assay ← pibrentasvir · direct sigmoid Emax (Hill) effect | — | Schnell G et al., Hepatitis C virus genetic diversity by…, PloS one (2018) | [10.1371/journal.pone.0205186](https://doi.org/10.1371/journal.pone.0205186) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=pibrentasvir).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP3A4` inhibitor, `SLCO1B1` inhibitor, `SLCO1B3` inhibitor, `UGT1A1` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor, `UGT1A1` inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 02:42 | 0:04 | 2/0/0 | 3/0/0 | 0/0/0 | 3,942/180 | einfracz / qwen3.8-27b | 4 | 1/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Suleiman_2020.pdf` | Suleiman AA et al., Population Pharmacokinetics of Glecapre…, Journal of clinical pharmac… (2020) | popPK | 10 | [10.1002/jcph.1524](https://doi.org/10.1002/jcph.1524) | [31515816](https://pubmed.ncbi.nlm.nih.gov/31515816) | The study describes a population PK model for pibrentasvir with 2-compartment modeling, but specific numeric parameter values (CL, V, Q, ka) are not explicitly listed in the provided text, likely residing in the full results or supplementary tables. |

<sub>queue written 2026-11-24 02:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ng_2017 | irrelevant | 0 | 0 | In vitro antiviral activity/resistance study with EC50s only; no PK disposition parameters (CL, V, half-life, or PK model) for pibrentasvir. |
| popPK | Nguyen_2020 | irrelevant | 0 | 0 | This is an in vitro virology study assessing the antiviral efficacy (EC50) of pibrentasvir against HCV replicons, not a pharmacokinetic study measuring disposition parameters like clearance or volume. |
| PGx | Nguyen_2020 | not_relevant | 0 | 0 | The paper focuses on drug susceptibility of viral subtypes (NS5A resistance) rather than a pharmacogenomic effect on the patient's PK/PD. |
| popPK | Oberoi_2020 | irrelevant | 2 | 0 | The paper is a Thorough QT study focused on cardiac safety and PK-PD relationship, not a primary pharmacokinetic study reporting quantitative disposition parameters like clearance, volume, or half-life for pibrentasvir. |
| PGx | Oberoi_2020 | not_relevant | 0 | 0 | The study is a thorough QT trial in healthy subjects and does not report any pharmacogenomic effects or gene variant analyses. |
| popPK | Schnell_2018 | irrelevant | 0 | 0 | This is an HCV genetic diversity/virology study; pibrentasvir is only the treatment drug and no PK parameters (CL, V, half-life, PK model) are reported. |
| popPK | Suleiman_2020 | relevant | 10 | 4 | The study describes a population PK model for pibrentasvir with 2-compartment modeling, but specific numeric parameter values (CL, V, Q, ka) are not explicitly listed in the provided text, likely residing in the full results or supplementary tables. |
| PGx | Suleiman_2020 | not_relevant | 0 | 0 | The paper analyzes population PK covariates (demographics, disease status) but does not report any pharmacogenomic effects or gene variant associations for pibrentasvir. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpibrentasvir%5D&amp;body=Drug%3A%20pibrentasvir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pibrentasvir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 16:22 UTC</sub>
