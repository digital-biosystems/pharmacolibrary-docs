<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C03A&quot;,&quot;href&quot;:&quot;atc/C03A.md&quot;},{&quot;label&quot;:&quot;chlorothiazide&quot;}]"></div>

# chlorothiazide

- **generic name:** chlorothiazide
- **ATC codes:** `C03AA04`, `C03AB04`
- **DrugBank:** [DB00880](https://go.drugbank.com/drugs/DB00880) · **PubChem:** [CID 2720](https://pubchem.ncbi.nlm.nih.gov/compound/2720)
- **molar mass:** 295.723 g/mol (C7H6ClN3O4S2) — DrugBank
- **groups:** approved, investigational, vet_approved

## About

Chlorothiazide is a thiazide diuretic that manages fluid retention in conditions like heart failure and high blood pressure. It is usually taken by mouth as a tablet, but an intravenous form exists for use in intensive care units. The drug is widely utilized in clinical settings and included on the World Health Organization essential medicines list.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2603363](https://www.wikidata.org/wiki/Q2603363), [Wikipedia](https://en.wikipedia.org/wiki/Chlorothiazide?oldid=1328960648) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=chlorothiazide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | brain | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `SLC22A6` inhibitor | DrugBank actor |
| excretion | mammary gland | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | placenta | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CA1 (inhibitor), CA2 (inhibitor), SLC12A3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-06 15:17 | 1:12 | 0/0/0 | 0/0/0 | 0/0/0 | 29,895/1,163 | ollama / qwen3.8:27b-mtp-q8_0 | 1 | 1/1 | 0/1 | 0 |

## Coverage

- **PubMed hits:** 43 matched, 41 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Roch-Ramel_1997.pdf` | Roch-Ramel F et al., Effects of uricosuric and antiuricosuri…, The Journal of pharmacology… (1997) | pd | 4 |  | [9023298](https://www.ncbi.nlm.nih.gov/pubmed/9023298) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-10-06 15:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | AUCLAIR_1963 | irrelevant | 0 | 0 | no_text gate: only 150 chars of text extracted (&lt; 400) |
| PD | AUCLAIR_1963 | not_relevant | 0 | 0 | The paper focuses on toxicity and general pharmacology of a different compound (trichloromethylhydro chlorothiazide), not chlorothiazide, and does not report specific numeric PD parameters for chlorothiazide. |
| popPK | AUCLAIR_1963_2 | irrelevant | 0 | 0 | no_text gate: only 135 chars of text extracted (&lt; 400) |
| PD | AUCLAIR_1963_2 | not_relevant | 0 | 0 | The provided text is only the title of the paper and does not contain the full text, data, or numeric PD parameters required to assess the exposure-response relationship. |
| popPK | BARTORELLI_1961 | irrelevant | 0 | 0 | no_text gate: only 62 chars of text extracted (&lt; 400) |
| PD | BARTORELLI_1961 | not_relevant | 1 | 0 | The provided text is only a title and does not contain the full text or any numeric PD parameters, curves, or model fits. |
| PGx | Beéry_2012 | not_relevant | 0 | 0 | The paper characterizes the interaction between chlorothiazide and the ABCG2 transporter in vitro but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Cabré_2026 | irrelevant | 0 | 0 | The paper is a narrative review of cardiovascular pharmacotherapy and does not report quantitative pharmacokinetic parameters for chlorothiazide. |
| PD | Cabré_2026 | not_relevant | 0 | 0 | The text is a narrative review of cardiovascular pharmacotherapy and does not contain specific data, models, or numeric parameters for chlorothiazide. |
| popPK | Christesen_2002 | irrelevant | 0 | 0 | The paper reports on a glucokinase mutation and glucose homeostasis, using chlorothiazide only as a therapeutic agent without reporting any pharmacokinetic parameters for it. |
| PD | Christesen_2002 | not_relevant | 0 | 0 | The paper reports a glucokinase mutation and its effect on glucose-stimulated insulin release, but does not provide any pharmacodynamic or exposure-response data for chlorothiazide. |
| popPK | Corrigan_1980 | irrelevant | 2 | 0 | The study reports bioavailability and excretion data (percent recovery) but does not provide quantitative compartmental pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| PD | Corrigan_1980 | not_relevant | 4 | 2 | The paper describes a qualitative dose-response relationship and notes non-linearity at higher doses, but it does not provide numeric PD parameters (e.g., Emax, EC50) or a quantitative effect-vs-concentration curve in the provided text. |
| PGx | Eadon_2018 | not_relevant | 2 | 0 | The text is a review introduction discussing challenges in pharmacogenomics and listing studies, but it does not report specific quantitative pharmacokinetic or pharmacodynamic effects of gene variants on chlorothiazide. |
| popPK | Eknoyan_1975 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of mitochondrial respiration, not a pharmacokinetic study, and reports no disposition parameters for chlorothiazide. |
| popPK | Frey_2003 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of gliclazide, not chlorothiazide. |
| PD | Frey_2003 | not_relevant | 0 | 0 | The paper reports a population PK/PD model for gliclazide, not chlorothiazide. |
| popPK | Gesek_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of sodium transport mechanisms in mouse cells where chlorothiazide is used as a pharmacological inhibitor, not a subject of pharmacokinetic analysis. |
| PD | Gesek_1995 | not_relevant | 3 | 2 | The paper reports qualitative inhibition percentages and Michaelis constants for substrate transport, but lacks a concentration-effect curve or specific PD parameters (like IC50 or Emax) for chlorothiazide. |
| popPK | Jokinen_2017 | irrelevant | 0 | 0 | The study focuses on the antinociceptive effects of diuretics on opioids and does not report pharmacokinetic parameters for chlorothiazide. |
| PD | Jokinen_2017 | not_relevant | 1 | 0 | The study reports that chlorothiazide did not enhance opioid antinociception and provides no concentration-effect data or numeric PD parameters for chlorothiazide. |
| popPK | Kong_2016 | irrelevant | 0 | 0 | The paper characterizes the pharmacology of PF-05190457 (a ghrelin receptor antagonist) and does not involve chlorothiazide. |
| PD | Kong_2016 | not_relevant | 0 | 0 | The paper characterizes the pharmacology of PF-05190457 (a ghrelin receptor antagonist), not chlorothiazide. |
| popPK | Lant_1986 | irrelevant | 0 | 0 | The text is a general review of diuretic pharmacology and mechanisms without reporting specific quantitative pharmacokinetic parameters for chlorothiazide. |
| PD | Lant_1986 | not_relevant | 1 | 0 | The text is a general review of diuretic pharmacology and clinical use, mentioning chlorothiazide only historically without providing any specific numeric PD parameters or exposure-response data. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of taspoglutide in type 2 diabetes and does not involve chlorothiazide or its pharmacokinetics. |
| PD | Li_2015 | not_relevant | 0 | 0 | The paper reports pharmacodynamic parameters for taspoglutide, not chlorothiazide. |
| popPK | Lo_2018 | irrelevant | 0 | 0 | The paper is a systematic review of glucose-lowering agents in diabetes and CKD and does not contain pharmacokinetic data for chlorothiazide. |
| PD | Lo_2018 | not_relevant | 0 | 0 | The paper is a systematic review of glucose-lowering agents in CKD and does not mention chlorothiazide or report any pharmacodynamic parameters. |
| popPK | Lukeman_1987 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor binding (IC50/Kd) and does not report pharmacokinetic disposition parameters for chlorothiazide. |
| popPK | MOYER_1957 | irrelevant | 1 | 0 | The paper reports pharmacodynamic diuretic responses (sodium excretion) rather than quantitative pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Maggi_1985 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fenquizone, not chlorothiazide, which is only mentioned as a comparator. |
| popPK | Maharaj_2015 | irrelevant | 2 | 0 | The study uses chlorothiazide data to parameterize a small intestinal water volume model, but does not report quantitative PK parameters (CL, V, etc.) for chlorothiazide itself. |
| popPK | McNeil_1987 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of clopamide, with chlorothiazide serving only as a comparator for diuretic efficacy without reported PK parameters. |
| popPK | Overgaard_2016 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of liraglutide, not chlorothiazide. |
| PD | Overgaard_2016 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PK) analysis for liraglutide, not chlorothiazide, and contains no pharmacodynamic (PD) or exposure-response modeling. |
| popPK | Poust_1976 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lithium, with chlorothiazide acting as a co-administered drug affecting lithium clearance, not as the subject drug. |
| popPK | Roch-Ramel_1997 | irrelevant | 0 | 0 | no_text gate: only 106 chars of text extracted (&lt; 400) |
| PD | Roch-Ramel_1997 | not_relevant | 0 | 0 | The paper focuses on urate transport mechanisms in brush-border membrane vesicles and does not report pharmacodynamic or exposure-response data for chlorothiazide. |
| popPK | Scott_1992 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of chlorothiazide's effect on bronchial smooth muscle contraction, not a pharmacokinetic study. |
| popPK | Shaik_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for gliclazide, not chlorothiazide. |
| PD | Shaik_2018 | not_relevant | 0 | 0 | The paper reports population pharmacokinetics (PK) of gliclazide, not chlorothiazide, and contains no pharmacodynamic (PD) or exposure-response analysis. |
| popPK | Sheiner_1981 | irrelevant | 0 | 0 | The paper is a methodological study evaluating population PK estimation techniques (NONMEM vs NPD/TS) using simulation and generic data, with no specific quantitative parameters reported for chlorothiazide. |
| PD | Sheiner_1981 | not_relevant | 0 | 0 | The paper focuses exclusively on pharmacokinetic (PK) parameter estimation methods and does not contain any pharmacodynamic (PD) or exposure-response data for chlorothiazide. |
| popPK | Tayo_1984 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vascular effects, not a pharmacokinetic study, and reports no disposition parameters. |
| PD | Tayo_1984 | not_relevant | 4 | 2 | The paper reports qualitative concentration-dependent effects and mentions EC50 for frusemide, but states chlorothiazide had no direct effect and only qualitatively reduced sensitivity to other agents without providing numeric PD parameters for chlorothiazide. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchlorothiazide%5D&amp;body=Drug%3A%20chlorothiazide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chlorothiazide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
