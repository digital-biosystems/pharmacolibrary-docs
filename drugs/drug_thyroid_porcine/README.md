<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Thyroid, porcine&quot;}]"></div>

# Thyroid, porcine

- **generic name:** Thyroid, porcine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09100](https://go.drugbank.com/drugs/DB09100) · **PubChem:** none

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 11:16 | 2:41 | 0/0/0 | 0/0/0 | 0/0/0 | 128,133/6,014 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 42 matched, 42 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Thotakura_1991.pdf` | Thotakura NR et al., Biological activity and metabolic clear…, Endocrinology (1991) | popPK | 5 | [10.1210/endo-128-1-341](https://doi.org/10.1210/endo-128-1-341) | [1846103](https://pubmed.ncbi.nlm.nih.gov/1846103) | The study reports metabolic clearance rates and relative half-life comparisons for recombinant TSH, which is a formulation of thyroid hormone (porcine/human TSH), but the specific numeric PK parameter values are described only in relative terms (e.g., "2-fold lower") and likely reside in data not fully detailed in the provided text. |
| `Sheehan_1995.pdf` | Sheehan MT et al., Receptor-specific activity of heteromer…, Peptide research (1995) | pd | 4 |  | [8589548](https://www.ncbi.nlm.nih.gov/pubmed/8589548) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-12 11:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amphoux-Fazekas_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of DIDS effects on iodide transport and enzyme activity in cultured porcine thyroid cells, not a pharmacokinetic study of thyroid_porcine drug disposition. |
| popPK | Atterwill_1989 | irrelevant | 0 | 0 | The study investigates the effect of omeprazole on thyroid function in rats, rather than the pharmacokinetics of thyroid_porcine. |
| popPK | Attia_2024 | irrelevant | 0 | 0 | The paper focuses on iodinated lipid nanoemulsion contrast agents, not the pharmacokinetics of thyroid_porcine. |
| popPK | Attia_2025 | irrelevant | 0 | 0 | The study concerns iodinated lipid nanoemulsions (contrast agents), not the pharmacokinetics of thyroid_porcine, and only mentions thyroid impact as a safety parameter (TSH) for the contrast agent. |
| popPK | Barera_2001 | irrelevant | 0 | 0 | The paper reports a case of celiac disease and macroamylasemia with autoimmune thyroiditis, but does not contain any pharmacokinetic data for thyroid_porcine. |
| popPK | Bourke_1999 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study characterizing P2 receptors on porcine thyroid cells, reporting no pharmacokinetic parameters (clearance, volume, half-life) for any drug. |
| popPK | Boyages_1989 | irrelevant | 0 | 0 | The paper investigates thyroid autoimmunity and autoimmune antibodies in children, containing no pharmacokinetic data for thyroid_porcine. |
| popPK | Bryant_1994 | irrelevant | 0 | 0 | The paper describes in vitro peptide binding assays for the TSH receptor and does not report pharmacokinetic parameters for thyroid_porcine. |
| popPK | Doi_1994 | irrelevant | 0 | 0 | The study is a receptor binding and molecular biology study of ANF on thyroid cells, not a pharmacokinetic study of thyroid_porcine. |
| popPK | Ealey_1985 | irrelevant | 0 | 0 | This is a mechanistic study of enzyme activity (naphthylamidase) in guinea pig thyroid tissue, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Ealey_1985_2 | irrelevant | 0 | 0 | The study investigates VIP stimulation of enzyme activity in thyroid tissue (cytochemistry) and does not report pharmacokinetic parameters for the drug thyroid_porcine. |
| popPK | Field_1968 | irrelevant | 0 | 0 | The paper reports in vitro metabolic responses (glucose oxidation and phospholipid synthesis) to LATS in thyroid slices, not pharmacokinetic disposition parameters for a drug. |
| popPK | Fonlupt_1997 | irrelevant | 0 | 0 | The study investigates calcium transport mechanisms in pig thyroid follicles and does not report pharmacokinetic parameters (CL, V, ka, etc.) for the drug thyroid_porcine. |
| popPK | Ginsberg_1983 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on iodine organification and receptor binding, containing no pharmacokinetic parameters. |
| popPK | Ginsberg_1983_2 | irrelevant | 0 | 0 | The paper investigates TSH receptor binding and thyroid stimulation using porcine thyroid cells in an in vitro mechanistic study, rather than reporting pharmacokinetic disposition parameters for the drug thyroid_porcine. |
| popPK | Holmer_2011 | irrelevant | 0 | 0 | The study evaluates the thermal effects of radiofrequency ablation on porcine thyroid tissue, not the pharmacokinetic disposition of the drug thyroid_porcine. |
| popPK | Jamar_2002 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of a radiolabeled anti-E-selectin antibody fragment in rheumatoid arthritis, and while the antibody targets porcine E-selectin, thyroid_porcine (thyroid extract) is not the subject drug. |
| popPK | Kaplan_1969 | irrelevant | 0 | 0 | no_text gate: only 57 chars of text extracted (&lt; 400) |
| popPK | Kotake_1993 | irrelevant | 0 | 0 | The paper describes an in vitro mechanistic study on the effects of anesthetics on thyroid hormone synthesis (H2O2 generation), not the pharmacokinetics of thyroid_porcine. |
| popPK | Lang_1980 | irrelevant | 0 | 0 | The study investigates propylthiouracil in rats and guinea pigs, not thyroid_porcine. |
| popPK | Larsson_2004 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on cell adhesion (E-cadherin) in pig thyroid cells, not a pharmacokinetic study of the drug thyroid_porcine. |
| popPK | Morris_1990 | irrelevant | 0 | 0 | The paper is an in-vitro receptor binding study examining the structure-activity relationship of TSH beta peptides, not a pharmacokinetic study of thyroid_porcine. |
| popPK | Nakamura_1987 | irrelevant | 0 | 0 | This is a mechanistic in-vitro study of calcium signaling in porcine thyroid microsomes, not a pharmacokinetic study of a drug. |
| popPK | Nakamura_1987_2 | irrelevant | 0 | 0 | The paper describes in-vitro membrane biochemistry (NADPH-oxidase activity) and does not report pharmacokinetic disposition parameters for a drug. |
| popPK | Nakamura_1988 | irrelevant | 0 | 0 | The paper describes the molecular mechanism of iodide transport in thyroid vesicles (in vitro) and does not report systemic pharmacokinetic parameters for the drug thyroid_porcine. |
| popPK | Nasu_1993 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on the effect of ethanol on thyroid function, not a pharmacokinetic study of thyroid_porcine. |
| popPK | Nasu_1994 | irrelevant | 0 | 0 | The study focuses on the mechanism of iodide transport inhibition in cultured porcine thyroid follicles and does not report pharmacokinetic parameters (CL, V, etc.) for thyroid_porcine. |
| popPK | Neylan_1982 | irrelevant | 0 | 0 | The paper describes an in vitro cytochemical bioassay for thyroid-stimulating activity, not the pharmacokinetics of thyroid_porcine. |
| popPK | Paul_2013 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of thyroperoxidase inhibition by xenobiotics and does not report pharmacokinetic parameters for thyroid porcine. |
| popPK | Ritz_2009 | irrelevant | 0 | 0 | The study evaluates laser-induced thermotherapy for thyroid nodules and reports thermal lesion volumes and temperatures, not pharmacokinetic parameters for the drug thyroid_porcine. |
| PGx | Selmi-Ruby_2003 | not_relevant | 0 | 0 | The paper reports on alternative splicing variants of the porcine NIS gene and their functional activity, which is a study on molecular biology and protein function, not a pharmacogenomic effect of a specific drug variant on PK or PD. |
| popPK | Sheehan_1995 | irrelevant | 0 | 0 | The paper describes the receptor binding and biological activity of synthetic TSH analog peptides in vitro, not the pharmacokinetics of porcine thyroid tissue or a specific drug named 'thyroid_porcine'. |
| popPK | Sjöberg_1975 | irrelevant | 0 | 0 | The study reports clinical efficacy and changes in serum calcium/creatinine, not the pharmacokinetic disposition parameters (CL, V, ka, etc.) of thyroid_porcine. |
| popPK | Takeya_2007 | irrelevant | 0 | 0 | The paper describes glycan structure analysis of thyroglobulin via lectin binding assays and contains no pharmacokinetic parameters (CL, V, t1/2, etc.) for thyroid_porcine. |
| popPK | Thotakura_1991 | relevant | 5 | 0 | The study reports metabolic clearance rates and relative half-life comparisons for recombinant TSH, which is a formulation of thyroid hormone (porcine/human TSH), but the specific numeric PK parameter values are described only in relative terms (e.g., "2-fold lower") and likely reside in data not fully detailed in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bthyroid_porcine%5D&amp;body=Drug%3A%20thyroid_porcine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_thyroid_porcine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
