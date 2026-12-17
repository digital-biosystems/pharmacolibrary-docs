<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Arbaclofen&quot;}]"></div>

# Arbaclofen

- **generic name:** Arbaclofen
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB08891](https://go.drugbank.com/drugs/DB08891) · **PubChem:** [CID 44602](https://pubchem.ncbi.nlm.nih.gov/compound/44602)
- **molar mass:** 213.661 g/mol (C10H12ClNO2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Arbaclofen_placarbil">Wikipedia</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=arbaclofen).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: GABBR1 (target), GABBR2 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 17:28 | 2:54 | 0/0/0 | 0/0/0 | 0/0/0 | 174,327/6,743 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 23 matched, 51 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Woodward_1992.pdf` | Woodward RM et al., Effects of steroids on gamma-aminobutyr…, Molecular pharmacology (1992) | pd | 5 |  | [1370710](https://www.ncbi.nlm.nih.gov/pubmed/1370710) | metadata signals extractable PD data (EC50) |
| `Rohrbacher_1997.pdf` | Rohrbacher J et al., GABAB receptor-mediated inhibition of s…, The Journal of physiology (1997) | pd | 4 | [10.1113/jphysiol.1997.sp022055](https://doi.org/10.1113/jphysiol.1997.sp022055) | [9161988](https://www.ncbi.nlm.nih.gov/pubmed/9161988) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 17:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abellán_2000 | irrelevant | 0 | 0 | The study is a neuropharmacological investigation of GABA(B) receptor effects on serotonergic neurons using baclofen, not a pharmacokinetic study of arbaclofen. |
| popPK | Bernasconi_1992 | irrelevant | 0 | 0 | The study focuses on GHB and GABAB receptors in rats, using baclofen (not arbaclofen) only as a comparator agonist, and contains no pharmacokinetic parameters for arbaclofen. |
| popPK | Broggi_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating an EEG biomarker (N170 latency) for treatment response in autism, not a pharmacokinetic study, and contains no PK parameters for arbaclofen. |
| popPK | Bräm_2026 | irrelevant | 0 | 0 | The paper describes a methodological approach for automated pharmacometric modeling using warfarin and generic PK data, with no mention of arbaclofen or its specific parameters. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rivaroxaban, not arbaclofen. |
| popPK | Chen_2026_2 | irrelevant | 0 | 0 | The paper is a methodological study on using Stochastic Differential Equations in NONMEM for model diagnostics, using simulated data, and does not report pharmacokinetic parameters for arbaclofen. |
| popPK | Costa_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for lamivudine, not arbaclofen. |
| popPK | Dahan_2026 | irrelevant | 0 | 0 | The paper is a narrative review of Model-Informed Drug Development for analgesics and does not report specific quantitative pharmacokinetic parameters for arbaclofen. |
| popPK | Davies_2026 | irrelevant | 0 | 0 | The paper is a narrative review on artificial intelligence tools in pharmaceutical science and contains no pharmacokinetic data or parameters for arbaclofen. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atomoxetine, not arbaclofen. |
| popPK | Forn-Cuní_2026 | irrelevant | 0 | 0 | The study focuses on bedaquiline and clarithromycin in zebrafish, with no mention of arbaclofen. |
| popPK | Frydenvang_1994 | irrelevant | 0 | 0 | The paper studies the pharmacology of phaclofen (a GABAB antagonist) and baclofen, not the pharmacokinetics of arbaclofen. |
| popPK | Gjoni_2006 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of GABA(B) receptor modulation in rat striatum using microdialysis, not a pharmacokinetic study of arbaclofen. |
| popPK | Hanke_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of iclepertin, not arbaclofen. |
| popPK | Hoeben_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of calaspargase pegol, not arbaclofen. |
| popPK | Ideno_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lorlatinib, not arbaclofen. |
| popPK | Jia_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for rivaroxaban, not arbaclofen. |
| popPK | Karla_1999 | irrelevant | 0 | 0 | The paper describes the synthesis and pharmacological activity (receptor binding and functional assays) of baclofen homologues, not the pharmacokinetics of arbaclofen. |
| popPK | Karlsen_2026 | irrelevant | 0 | 0 | The paper describes a general framework for benchmarking covariate model building methods using simulated datasets and does not report specific pharmacokinetic parameters for arbaclofen. |
| popPK | Kohlenbach_1990 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of baclofen (a GABA-B agonist) on blood pressure in rats, not the pharmacokinetics of arbaclofen. |
| popPK | Kwack_2026 | irrelevant | 0 | 0 | The study focuses on warfarin, theophylline, and tobramycin, and does not contain any data or parameters for arbaclofen. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for gotistobart, not arbaclofen. |
| popPK | Lim_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of osimertinib, not arbaclofen. |
| popPK | Mandema_1992 | irrelevant | 0 | 0 | The study investigates baclofen, not arbaclofen, and focuses on pharmacodynamics/effect-site kinetics rather than arbaclofen's disposition parameters. |
| popPK | Ooi_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of elafibranor, not arbaclofen. |
| popPK | Radnikow_2001 | irrelevant | 0 | 0 | The study is a mechanistic electrophysiology investigation of GABA(B) receptors in mouse brain tissue using baclofen (a different drug) as a tool compound, not a pharmacokinetic study of arbaclofen. |
| PGx | Renier_2007 | not_relevant | 0 | 0 | The paper studies baclofen (not arbaclofen) in zebrafish and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Rohrbacher_1997 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of GABAB receptor mechanisms in rat neurons, not a pharmacokinetic study of arbaclofen. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ocrelizumab, not arbaclofen. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review of 5-fluorouracil pharmacokinetics and does not contain data for arbaclofen. |
| popPK | Vicente_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for infliximab, not arbaclofen. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper focuses on population pharmacokinetic models for polymyxin B, not arbaclofen. |
| popPK | Wanika_2026 | irrelevant | 0 | 0 | The paper is a methodological study on uncertainty quantification using simulated data and does not report pharmacokinetic parameters for arbaclofen. |
| popPK | Williams_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cabozantinib, not arbaclofen. |
| popPK | Woodward_1992 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study on GABA receptors in Xenopus oocytes and does not report pharmacokinetic parameters for arbaclofen. |
| popPK | Xie_2006 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of GABA(B) receptor modulation in mouse hypothalamus using baclofen, not a pharmacokinetic study of arbaclofen. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a systematic review of vancomycin pharmacokinetics, not arbaclofen. |
| popPK | Xu_2026_2 | irrelevant | 0 | 0 | The paper is a review of AI methods for pharmacokinetics focusing on antiepileptic drugs (lacosamide, lamotrigine, oxcarbazepine) and does not report quantitative PK parameters for arbaclofen. |
| popPK | Yanovsky_2003 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of GABA(B) receptor function in mouse hippocampal slices, not a pharmacokinetic study of arbaclofen. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a review of mycophenolate sodium pharmacokinetics and does not mention arbaclofen. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper describes a software tool for pharmacokinetic diagnostics and does not report any quantitative disposition parameters for arbaclofen. |
| popPK | Zhang_2026_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of imatinib, not arbaclofen. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Barbaclofen%5D&amp;body=Drug%3A%20arbaclofen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_arbaclofen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
