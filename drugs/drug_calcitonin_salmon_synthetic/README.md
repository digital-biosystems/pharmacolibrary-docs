<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;H05B&quot;,&quot;href&quot;:&quot;atc/H05B.md&quot;},{&quot;label&quot;:&quot;calcitonin (salmon synthetic)&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;CalcitoninSalmonSynthetic_Beveridge1976_reference&quot;,&quot;label&quot;:&quot;Beveridge_1976_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_calcitonin_salmon_synthetic/CalcitoninSalmonSynthetic_Beveridge1976_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# calcitonin (salmon synthetic)

- **generic name:** calcitonin (salmon synthetic)
- **ATC codes:** `H05BA01`
- **DrugBank:** [DB00017](https://go.drugbank.com/drugs/DB00017) · **PubChem:** none
- **groups:** approved, investigational

## About

Salmon calcitonin is an anti-parathyroid hormone used to treat osteoporosis. It is given as a nasal spray or via injection by intramuscular, subcutaneous, or intravenous routes. The medication is approved and also remains investigational for further uses.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q20801721](https://www.wikidata.org/wiki/Q20801721), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| calcitonin_salmon_synthetic | metabolite | 3431.89 | C145H240N44O48S2 | PubChem | [16133812](https://pubchem.ncbi.nlm.nih.gov/compound/16133812) | Beveridge_1976, Huwyler_1979 |
| synthetic salmon calcitonin | metabolite | 3431.89 | C145H240N44O48S2 | PubChem | [16220016](https://pubchem.ncbi.nlm.nih.gov/compound/16220016) | Beveridge_1976 |

## Start here

> **Beveridge_1976_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> patients. [Run it in the simulator](drugs/drug_calcitonin_salmon_synthetic/CalcitoninSalmonSynthetic_Beveridge1976_reference.md?tab=Simulation) · [record](drugs/drug_calcitonin_salmon_synthetic/CalcitoninSalmonSynthetic_Beveridge1976_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [Beveridge_1976_reference](drugs/drug_calcitonin_salmon_synthetic/CalcitoninSalmonSynthetic_Beveridge1976_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Beveridge T et al., Pharmacokinetic study with synthetic sa…, Zeitschrift fur Gastroenter… (1976) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q3 — no SI value to build from</sub> | [Huwyler_1979_reference](drugs/drug_calcitonin_salmon_synthetic/CalcitoninSalmonSynthetic_Huwyler1979_reference.md) | — | 1-compartment (no model) | 2 | Huwyler R et al., Plasma kinetics and urinary excretion o…, The American journal of phy… (1979) | [10.1152/ajpendo.1979.236.1.E15](https://doi.org/10.1152/ajpendo.1979.236.1.E15) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=calcitonin_salmon_synthetic).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | skeletal muscle | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CALCR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 10:18 | 6:18 | 2/0/0 | 0/0/0 | 0/0/0 | 203,011/5,113 | einfracz / qwen3.8-27b | 7 | 1/6 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 80 matched, 25 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Beveridge_1976.pdf` | Beveridge T et al., Pharmacokinetic study with synthetic sa…, Zeitschrift fur Gastroenter… (1976) | popPK | 10 |  | [64046](https://pubmed.ncbi.nlm.nih.gov/64046) | The paper provides quantitative pharmacokinetic parameters (half-lives, volume of distribution, bioavailability) for synthetic salmon calcitonin in humans directly in the evidence. |
| `Hinchcliffe_2005.pdf` | Hinchcliffe M et al., Effect of chitosan on the intranasal ab…, The Journal of pharmacy and… (2005) | popPK | 9 | [10.1211/0022357056073](https://doi.org/10.1211/0022357056073) | [15969922](https://pubmed.ncbi.nlm.nih.gov/15969922) | The study reports quantitative PK parameters (bioavailability, clearance implied by AUC) for calcitonin in sheep, but specific numeric values for CL or V are not present in the provided text abstract. |
| `Huwyler_1979.pdf` | Huwyler R et al., Plasma kinetics and urinary excretion o…, The American journal of phy… (1979) | popPK | 9 | [10.1152/ajpendo.1979.236.1.E15](https://doi.org/10.1152/ajpendo.1979.236.1.E15) | [571211](https://pubmed.ncbi.nlm.nih.gov/571211) | Reports quantitative metabolic clearance rates (MCR) and half-life comparisons for salmon calcitonin in humans. |
| `Lee_1999.pdf` | Lee KC et al., Preparation and characterization of pol…, Pharmaceutical development… (1999) | popPK | 8 | [10.1081/pdt-100101361](https://doi.org/10.1081/pdt-100101361) | [10231888](https://pubmed.ncbi.nlm.nih.gov/10231888) | The study reports plasma clearance half-lives for PEG-modified salmon calcitonin in rats, providing relevant disposition data for the subject molecule. |
| `Simmons_1988.pdf` | Simmons RE et al., Renal metabolism of calcitonin, The American journal of phy… (1988) | popPK | 5 | [10.1152/ajprenal.1988.254.4.F593](https://doi.org/10.1152/ajprenal.1988.254.4.F593) | [2833122](https://pubmed.ncbi.nlm.nih.gov/2833122) | The study reports quantitative renal clearance values for salmon calcitonin (sCT) and human calcitonin (hCT) in isolated rat kidneys, which are disposition parameters, though limited to renal extraction rather than a full systemic PK model. |
| `Thamsborg_1999.pdf` | Thamsborg G, Effect of nasal salmon calcitonin on ca…, Danish medical bulletin (1999) | popPK | 5 |  | [10327295](https://pubmed.ncbi.nlm.nih.gov/10327295) | The abstract describes pharmacokinetic properties (AUC, dose dependence) but does not report specific quantitative disposition parameters like clearance, volume, or half-life values. |

<sub>queue written 2026-10-07 10:17 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amer_2025 | irrelevant | 0 | 0 | This is a review article on peptide delivery systems that mentions salmon calcitonin only as an example of a peptide with poor bioavailability, without reporting any specific quantitative PK parameters (CL, V, ka, etc.) for it. |
| popPK | Arrigoni_2021 | irrelevant | 0 | 0 | The study investigates receptor pharmacology and body weight effects in mice, reporting no pharmacokinetic parameters (CL, V, half-life, etc.) for salmon calcitonin. |
| popPK | Brayden_2020 | irrelevant | 1 | 0 | This is a review article that mentions salmon calcitonin only as an example of a peptide that has completed Phase III trials, without reporting specific quantitative pharmacokinetic parameters. |
| popPK | Brossard_1993 | irrelevant | 0 | 0 | This is a clinical case report describing the treatment of hyperparathyroidism with calcitonin, but it does not report any pharmacokinetic parameters (CL, V, t1/2, etc.) for the drug. |
| popPK | Clark_1980 | irrelevant | 0 | 0 | The study examines renal clearance and electrolyte excretion in starlings, not the systemic pharmacokinetic parameters (e.g., CL, V, half-life) of calcitonin_salmon_synthetic. |
| popPK | Deganutti_2022 | irrelevant | 0 | 0 | The paper is a structural and mechanistic study of the GLP-1 receptor using agonists like GLP-1 and exendin-4, and does not involve calcitonin_salmon_synthetic or its pharmacokinetics. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper concerns the risk assessment of polybrominated diphenyl ethers (PBDEs) in food and contains no pharmacokinetic data for calcitonin_salmon_synthetic. |
| popPK | Hinchcliffe_2005 | relevant | 9 | 2 | The study reports quantitative PK parameters (bioavailability, clearance implied by AUC) for calcitonin in sheep, but specific numeric values for CL or V are not present in the provided text abstract. |
| popPK | Kurose_1987 | irrelevant | 4 | 0 | The paper describes qualitative pharmacokinetics (time to max concentration) but does not report specific quantitative PK parameters (CL, V, t1/2, Cmax values) for calcitonin_salmon_synthetic. |
| popPK | Lee_1999 | relevant | 8 | 4 | The study reports plasma clearance half-lives for PEG-modified salmon calcitonin in rats, providing relevant disposition data for the subject molecule. |
| popPK | Ludwig_2026 | irrelevant | 0 | 0 | The paper is a neuroanatomical and transcriptomic study on amylin receptor neurons, not a pharmacokinetic study of calcitonin. |
| popPK | Pun_1987 | irrelevant | 1 | 0 | The study investigates the physiological effect of salmon calcitonin on serum prolactin secretion, not its pharmacokinetic disposition parameters. |
| popPK | Quamme_1980 | irrelevant | 0 | 0 | The study investigates renal electrolyte transport mechanisms and uses clearance as a physiological measurement for tubular function, rather than reporting pharmacokinetic disposition parameters (CL, V, T1/2) for calcitonin. |
| popPK | Sjöberg_1975 | irrelevant | 0 | 0 | The paper is a clinical efficacy study reporting serum calcium and creatinine changes, containing no pharmacokinetic parameters (CL, V, t1/2, etc.) for calcitonin. |
| popPK | Sommerville_1987 | irrelevant | 0 | 0 | The study investigates renal function (GFR, excretion rates) and plasma calcium homeostasis in chickens, not the pharmacokinetic disposition parameters (CL, V, half-life) of the drug. |
| popPK | Thamsborg_1999 | irrelevant | 5 | 0 | The abstract describes pharmacokinetic properties (AUC, dose dependence) but does not report specific quantitative disposition parameters like clearance, volume, or half-life values. |
| popPK | Vasović_2026 | irrelevant | 0 | 0 | The paper is a narrative review on oral peptide delivery technologies and does not report specific quantitative pharmacokinetic parameters (CL, V, Q, ka) for calcitonin. |
| popPK | Yang_2012 | irrelevant | 2 | 0 | The study focuses on pulmonary distribution and qualitative hypocalcemia effects in rats, without providing specific quantitative PK parameters like clearance or volume for the drug. |
| popPK | Yoo_2000 | irrelevant | 0 | 0 | The provided evidence contains no scientific content, only software metadata. |
| popPK | Zhu_2021 | irrelevant | 0 | 0 | This is a review of oral delivery technologies for peptides; while calcitonin (sCT) is mentioned in a table regarding oral bioavailability percentages, the paper does not report population pharmacokinetic parameters (CL, V, ka, etc.) for calcitonin. |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcalcitonin_salmon_synthetic%5D&amp;body=Drug%3A%20calcitonin_salmon_synthetic%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_calcitonin_salmon_synthetic%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 10:17 UTC</sub>
