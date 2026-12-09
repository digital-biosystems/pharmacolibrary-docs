<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01A&quot;,&quot;href&quot;:&quot;atc/L01A.md&quot;},{&quot;label&quot;:&quot;fotemustine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Fotemustine_Bourhis2003_reference&quot;,&quot;label&quot;:&quot;Bourhis_2003_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fotemustine/Fotemustine_Bourhis2003_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# fotemustine

- **generic name:** fotemustine
- **ATC codes:** `L01AD05`
- **DrugBank:** [DB04106](https://go.drugbank.com/drugs/DB04106) · **PubChem:** [CID 46936889](https://pubchem.ncbi.nlm.nih.gov/compound/46936889)
- **molar mass:** 315.69 g/mol (C9H19ClN3O5P) — DrugBank
- **groups:** investigational

## About

Fotemustine is a nitrosourea alkylating agent used to treat metastatic melanoma. It is given intravenously as an injection. The drug is available in Europe, though it has not been approved in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1439555](https://www.wikidata.org/wiki/Q1439555), [Wikipedia](https://en.wikipedia.org/wiki/Fotemustine?oldid=1336668257) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| fotemustine | parent | 315.69 | C9H19ClN3O5P | DrugBank | [46936889](https://pubchem.ncbi.nlm.nih.gov/compound/46936889) | Bourhis_2003_PAGE, Hartmann_1997 |

## Start here

> **Bourhis_2003_PAGE_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> patients with various types of cancer, n = 84. [Run it in the simulator](drugs/drug_fotemustine/Fotemustine_Bourhis2003_reference.md?tab=Simulation) · [record](drugs/drug_fotemustine/Fotemustine_Bourhis2003_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.1</text><line x1="306.7" y1="18" x2="306.7" y2="58" stroke="#ddd"/><text x="306.7" y="72" font-size="10" text-anchor="middle">1</text><line x1="423.3" y1="18" x2="423.3" y2="58" stroke="#ddd"/><text x="423.3" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Hartmann_1997 · CL</text><circle cx="203.9" cy="30.0" r="4" fill="#ef6c00"><title>Hartmann_1997 · CL: 0.1316 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Bourhis_2003_PAGE · CL</text><circle cx="532.0" cy="46.0" r="4" fill="#78909c"><title>Bourhis_2003_PAGE · CL: 85.4 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Bourhis_2003_PAGE_reference](drugs/drug_fotemustine/Fotemustine_Bourhis2003_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Y Bourhis et al., Population Pharmacokinetic Study of Fot…, PAGE (2003) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Hartmann_1997_reference](drugs/drug_fotemustine/Fotemustine_Hartmann1997_reference.md) | — | 1-compartment (no model) | 2 | Hartmann J et al., Hepatic arterial infusion of the nitros…, Oncology reports (1997) | [10.3892/or.4.1.167](https://doi.org/10.3892/or.4.1.167) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=fotemustine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: TXNRD1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 08:11 | 0:50 | 2/0/0 | 0/0/0 | 0/0/0 | 22,091/6,698 | einfracz / qwen3.8-27b | 7 | 1/6 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 39 matched, 34 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bourhis_2003_PAGE.pdf` | Y Bourhis et al., Population Pharmacokinetic Study of Fot…, PAGE (2003) | popPK | 10 |  |  | The paper is a population pharmacokinetic study of fotemustine in humans and reports specific quantitative parameters (CL 85.4 l/h, V 21.5 l, CV%) directly in the text. |

<sub>queue written 2026-12-08 08:10 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PD | Addeo_2011 | not_relevant | 0 | 0 | The paper is a clinical phase II trial reporting efficacy (response rates, PFS) and safety, but it does not contain any pharmacokinetic data, exposure-response analysis, or numeric PD parameters. |
| popPK | Benay_2015_PAGE | irrelevant | 0 | 0 | The paper describes a methodological approach for parameter estimation and uses fotemustine only as a case study to demonstrate the algorithm, without reporting specific quantitative disposition parameter values. |
| PD | Binder_1992 | not_relevant | 0 | 0 | The paper reports only clinical response rates and toxicity in a small cohort without any pharmacokinetic data, concentration-effect analysis, or numeric PD parameters. |
| PD | Comella_1997 | not_relevant | 0 | 0 | The paper reports clinical efficacy and toxicity outcomes for a fixed-dose combination regimen but contains no pharmacokinetic data, concentration-effect analysis, or numeric PD parameters. |
| PD | Dine_1998 | not_relevant | 0 | 0 | The paper is a chemical stability and compatibility study of fotemustine in solution, reporting no pharmacodynamic or exposure-response data. |
| popPK | Etinosa_2026 | irrelevant | 0 | 0 | The paper is a review on functional biomaterials for cancer drug delivery and does not contain any pharmacokinetic data or specific parameters for fotemustine. |
| PD | Fabi_2009 | not_relevant | 3 | 2 | The paper reports a clinical dose-response comparison (response rates across three dose groups) but lacks pharmacokinetic data, concentration-effect modeling, or formal PD parameters (Emax, EC50), making it a clinical efficacy study rather than a pharmacodynamic analysis. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper is a review of ML-enhanced PBPK models for nanocarriers and does not contain any pharmacokinetic data or parameters for fotemustine. |
| popPK | Huitema_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of thioTEPA and its metabolite TEPA, not fotemustine. |
| PD | Lee_1993_2 | not_relevant | 3 | 2 | The paper reports a qualitative dose-response relationship for dacarbazine (response rates at 3 dose levels) but provides no numeric PD parameters (e.g., Emax, EC50) or concentration-effect data for fotemustine. |
| PD | McBain_2021 | not_relevant | 0 | 0 | The paper is a network meta-analysis of clinical outcomes (OS/PFS) and does not report any pharmacokinetic or pharmacodynamic modeling, exposure-response relationships, or numeric PD parameters for fotemustine. |
| popPK | Poddar_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of DI-87, a novel dCK inhibitor, in mice, and does not report data for fotemustine. |
| PD | Silvani_2008 | not_relevant | 0 | 0 | The paper reports clinical efficacy outcomes (PFS, OS, response rates) for a fixed-dose regimen but contains no pharmacokinetic data, exposure-response analysis, or numeric PD parameters. |
| PGx | Sinha_2003 | not_relevant | 0 | 0 | The study investigates proteomic changes in cell lines associated with chemoresistance to fotemustine and other drugs, but does not report pharmacogenomic associations affecting PK or PD parameters in humans. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper describes the discovery and pharmacological evaluation of novel mu-opioid receptor agonists, not the pharmacokinetics of fotemustine. |
| popPK | Watkins_2024 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of a small molecule MST1/2 inhibitor (mCLC846), not fotemustine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfotemustine%5D&amp;body=Drug%3A%20fotemustine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fotemustine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 08:10 UTC</sub>
