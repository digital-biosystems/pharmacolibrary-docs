<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;rucaparib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Rucaparib_Wang2015_nlmixr2lib&quot;,&quot;label&quot;:&quot;Wang_2015_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_rucaparib/Rucaparib_Wang2015_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# rucaparib

- **generic name:** rucaparib
- **ATC codes:** `L01XK03`
- **DrugBank:** [DB12332](https://go.drugbank.com/drugs/DB12332) · **PubChem:** [CID 9931954](https://pubchem.ncbi.nlm.nih.gov/compound/9931954)
- **molar mass:** 323.371 g/mol (C19H18FN3O) — DrugBank
- **groups:** approved, investigational

## About

Rucaparib is a PARP inhibitor used to treat cancers of the ovary, fallopian tube, and peritoneum. It is administered orally as a tablet. It is authorised for use in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7376558](https://www.wikidata.org/wiki/Q7376558), [Wikipedia](https://en.wikipedia.org/wiki/Rucaparib?oldid=1329069042) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| rucaparib | parent | 323.371 | C19H18FN3O | DrugBank | [9931954](https://pubchem.ncbi.nlm.nih.gov/compound/9931954) | Liao_2022, Wang_2015 |

## Start here

> **Wang_2015_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Adults with advanced solid tumors (Part 1: any tumor type meeting eligibility criteria; Part 2: metastatic malignant melanoma) participating in a Phase 1 first-in-patient dose-escalation study A4991002., n = 32. [Run it in the simulator](drugs/drug_rucaparib/Rucaparib_Wang2015_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_rucaparib/Rucaparib_Wang2015_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Liao_2022 · CL</text><circle cx="209.9" cy="30.0" r="4" fill="#ef6c00"><title>Liao_2022 · CL: 11.4 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Wang_2015 · CL</text><circle cx="275.1" cy="46.0" r="4" fill="#66bb6a"><title>Wang_2015 · CL: 17.5 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Wang_2015_nlmixr2lib](drugs/drug_rucaparib/Rucaparib_Wang2015_nlmixr2lib.md) | ▶ model + simulator | 3-compartment, IV | 6 | Wang DD et al., PARP activity in peripheral blood lymph…, Clinical pharmacology in dr… (2015) | [10.1002/cpdd.176](https://doi.org/10.1002/cpdd.176) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'AUC0–inf (h ng·h…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Liao_2022_reference](drugs/drug_rucaparib/Rucaparib_Liao2022_reference.md) | — | 1-compartment (no model) | 7 | Liao M et al., Clinical Pharmacokinetics and Pharmacod…, Clinical pharmacokinetics (2022) | [10.1007/s40262-022-01157-8](https://doi.org/10.1007/s40262-022-01157-8) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Schwarcz_2024_MTT](drugs/drug_rucaparib/pd_Schwarcz_2024_MTT.md) | cell proliferation ← rucaparib · direct sigmoid Emax (Hill) effect | — | Schwarcz S et al., Cytostatic Bacterial Metabolites Interf…, Molecules (Basel, Switzerla… (2024) | [10.3390/molecules29133073](https://doi.org/10.3390/molecules29133073) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Wang_2015_PARP_activity](drugs/drug_rucaparib/pd_Wang_2015_PARP_activity.md) | PARP activity in peripheral blood lymphocytes ← rucaparib · direct Emax (saturable) effect | — | Wang DD et al., PARP activity in peripheral blood lymph…, Clinical pharmacology in dr… (2015) | [10.1002/cpdd.176](https://doi.org/10.1002/cpdd.176) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Wang_2015_PARP_activity_2](drugs/drug_rucaparib/pd_Wang_2015_PARP_activity_2.md) | PARP activity in tumor tissues ← rucaparib · direct Emax (saturable) effect | — | Wang DD et al., PARP activity in peripheral blood lymph…, Clinical pharmacology in dr… (2015) | [10.1002/cpdd.176](https://doi.org/10.1002/cpdd.176) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=rucaparib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| metabolism | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | brain | `CYP2D6` inhibitor/substrate | DrugBank actor |
| metabolism | kidney | `CYP3A5` inhibitor | DrugBank actor |
| metabolism | liver | `CYP1A2` inducer/inhibitor/substrate, `CYP2C19` inhibitor, `CYP2C8` inhibitor, `CYP2C9` inhibitor, `CYP2D6` inhibitor/substrate, `CYP3A4` inhibitor/substrate, `CYP3A5` inhibitor, `CYP3A7` inhibitor, `SLC22A1` inhibitor, `SLCO1B1` inhibitor, `SLCO1B3` inhibitor, `UGT1A1` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `CYP3A5` inhibitor, `UGT1A1` inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate, `ABCC4` inhibitor, `SLC22A6` inhibitor, `SLC22A8` inhibitor, `SLC47A1` inhibitor, `SLC47A2` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCC4` inhibitor, `ABCG2` inhibitor/substrate, `SLC47A1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: CYP3A43 (inhibitor), PARP1 (inhibitor), PARP2 (inhibitor), PARP3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-06 21:40 | 1:12 | 2/0/0 | 3/0/0 | 0/0/0 | 132,852/4,043 | einfracz / qwen3.8-27b | 4 | 1/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Green_2022.pdf` | Green ML et al., Population pharmacokinetics of rucapari…, Cancer chemotherapy and pha… (2022) | popPK | 10 | [10.1007/s00280-022-04413-7](https://doi.org/10.1007/s00280-022-04413-7) | [35397664](https://pubmed.ncbi.nlm.nih.gov/35397664) | The paper is a population pharmacokinetic study of rucaparib in humans, but the provided evidence contains no numeric parameter values (CL, V, etc.). |
| `Wang_2015.pdf` | Wang DD et al., PARP activity in peripheral blood lymph…, Clinical pharmacology in dr… (2015) | popPK | 10 | [10.1002/cpdd.176](https://doi.org/10.1002/cpdd.176) | [27128213](https://pubmed.ncbi.nlm.nih.gov/27128213) | The study reports a population PK model for rucaparib, but specific numeric disposition parameters (CL, V, Q) are not provided in the evidence text, only PK/PD parameters like IC50 and Imax. |

<sub>queue written 2026-10-06 21:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Choi_2020 | irrelevant | 0 | 0 | The study describes the synthesis and in vitro cytotoxic activity of a drug-dye conjugate, reporting no pharmacokinetic parameters for rucaparib. |
| popPK | Dimitrijevs_2026 | irrelevant | 0 | 0 | The paper is an in-vitro medicinal chemistry study synthesizing mitochondria-targeted derivatives of rucaparib, with no pharmacokinetic data. |
| popPK | Green_2022 | relevant | 10 | 0 | The paper is a population pharmacokinetic study of rucaparib in humans, but the provided evidence contains no numeric parameter values (CL, V, etc.). |
| popPK | Jackson_2024 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of radiation sensitivity (clonogenic survival and EC50) in GBM cell lines, not a pharmacokinetic study reporting disposition parameters like clearance or volume for rucaparib. |
| popPK | Konecny_2021 | irrelevant | 2 | 0 | This is a pharmacometrics/exposure-response analysis that utilizes a previously developed PK model but does not report the quantitative PK parameters (CL, V, ka, etc.) in the provided evidence. |
| popPK | Plummer_2013 | irrelevant | 3 | 0 | The abstract mentions that population pharmacokinetics were explored, but no quantitative PK parameter values (CL, V, t1/2, etc.) are provided in the evidence. |
| popPK | Schwarcz_2024 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of drug-metabolite interactions on cell proliferation, not a pharmacokinetic study, and reports no PK parameters for rucaparib. |
| popPK | Wang_2015 | relevant | 10 | 2 | The study reports a population PK model for rucaparib, but specific numeric disposition parameters (CL, V, Q) are not provided in the evidence text, only PK/PD parameters like IC50 and Imax. |
| popPK | Young_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the radiotracer 18F-FTT, not rucaparib itself, which is only mentioned as a structural analog. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brucaparib%5D&amp;body=Drug%3A%20rucaparib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rucaparib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 21:39 UTC</sub>
