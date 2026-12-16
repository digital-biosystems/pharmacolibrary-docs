<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Saw palmetto&quot;}]"></div>

# Saw palmetto

- **generic name:** Saw palmetto
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14360](https://go.drugbank.com/drugs/DB14360) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Serenoa">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Mohamed_2010_E_3_G](drugs/drug_saw_palmetto/pd_Mohamed_2010_E_3_G.md) | Estradiol-3-O-glucuronide (E-3-G) formation ← saw palmetto · inhibition effect | — | Mohamed MF et al., Inhibitory effects of commonly used her…, Xenobiotica; the fate of fo… (2010) | [10.3109/00498254.2010.505669](https://doi.org/10.3109/00498254.2010.505669) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 21:51 | 7:21 | 0/0/0 | 1/0/0 | 0/0/0 | 262,200/10,469 | einfracz / qwen3.8-27b | 7 | 2/5 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 54 matched, 53 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Albassam_2015.pdf` | Albassam AA et al., Inhibitory effect of six herbal extract…, Xenobiotica; the fate of fo… (2015) | pd | 4 | [10.3109/00498254.2014.989935](https://doi.org/10.3109/00498254.2014.989935) | [25430798](https://www.ncbi.nlm.nih.gov/pubmed/25430798) | metadata signals extractable PD data (IC50) |
| `Broadley_2026.pdf` | Broadley D et al., A proprietary lipidosterolic extract of…, International journal of co… (2026) | pd | 4 | [10.1111/ics.70035](https://doi.org/10.1111/ics.70035) | [41126502](https://www.ncbi.nlm.nih.gov/pubmed/41126502) | metadata signals extractable PD data (IC50) |
| `Oki_2005.pdf` | Oki T et al., Effects of saw palmetto extract on mict…, The Journal of urology (2005) | pd | 4 | [10.1097/01.ju.0000146273.26591.f5](https://doi.org/10.1097/01.ju.0000146273.26591.f5) | [15758812](https://www.ncbi.nlm.nih.gov/pubmed/15758812) | metadata signals extractable PD data (IC50) |
| `Izzo_2009.pdf` | Izzo AA et al., Interactions between herbal medicines a…, Drugs (2009) | pgx | 7 | [10.2165/11317010-000000000-00000](https://doi.org/10.2165/11317010-000000000-00000) | [19719333](https://www.ncbi.nlm.nih.gov/pubmed/19719333) | metadata signals extractable PGX data (CYP2E1, PK/PD-context) |
| `Markowitz_2003.pdf` | Markowitz JS et al., Multiple doses of saw palmetto (Serenoa…, Clinical pharmacology and t… (2003) | pgx | 7 | [10.1016/j.clpt.2003.08.010](https://doi.org/10.1016/j.clpt.2003.08.010) | [14663456](https://www.ncbi.nlm.nih.gov/pubmed/14663456) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |

<sub>queue written 2026-12-13 21:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelrazzak_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of a supplement blend on PCOS symptoms (BMI, hirsutism) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for saw palmetto. |
| popPK | Abe_2009 | irrelevant | 0 | 0 | The study reports in-vitro receptor binding and enzyme inhibition data (IC50, Kd, Bmax) for saw palmetto and its fatty acids, not pharmacokinetic disposition parameters (CL, V, ka, t1/2). |
| popPK | Albassam_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP2C8 enzyme inhibition by saw palmetto extracts, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Angwafor_2008 | irrelevant | 0 | 0 | The study measures hormonal endpoints (testosterone, DHT, estradiol) to assess pharmacodynamic effects, not pharmacokinetic parameters (CL, V, ka) for saw palmetto. |
| popPK | Arruzazabala_2005 | irrelevant | 0 | 0 | The study investigates pharmacodynamic effects (smooth muscle contraction and blood pressure) rather than pharmacokinetic parameters. |
| popPK | Avins_2013 | irrelevant | 0 | 0 | The study is a safety and toxicity trial reporting adverse events and laboratory abnormalities, not a pharmacokinetic study with quantitative disposition parameters. |
| popPK | Bracher_1997 | irrelevant | 0 | 0 | The paper is a review of phytopharmaceutical agents for BPH and does not report quantitative pharmacokinetic parameters for saw palmetto. |
| popPK | Broadley_2026 | irrelevant | 0 | 0 | The study is an in vitro/ex vivo mechanistic investigation of hair follicle organ culture and 5-alpha reductase inhibition, containing no pharmacokinetic parameters. |
| popPK | Bucci_2000 | irrelevant | 0 | 0 | The paper is a review of herbs for exercise performance and does not report any pharmacokinetic parameters for saw palmetto. |
| popPK | Cao_2006 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of contractility mechanisms in rat tissue, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Cheetham_2013 | irrelevant | 0 | 0 | The paper is a review of phytotherapy for LUTS and does not report any quantitative pharmacokinetic parameters for saw palmetto. |
| popPK | Chua_2014 | irrelevant | 0 | 0 | The study is a pharmacological characterization of prostate contractility in rats and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for saw palmetto. |
| popPK | Dhariwala_2019 | irrelevant | 0 | 0 | The paper is a review of herbal alternatives for androgenetic alopecia and does not report any quantitative pharmacokinetic parameters for saw palmetto. |
| popPK | Gerber_2000 | irrelevant | 0 | 0 | The paper is a clinical review of efficacy and safety for lower urinary tract symptoms, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Goldmann_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytotoxicity and gene expression, containing no pharmacokinetic parameters. |
| popPK | Gong_2004 | irrelevant | 0 | 0 | The paper is a review of saw palmetto's clinical efficacy in BPH and does not report any pharmacokinetic parameters or quantitative disposition data. |
| PGx | Gurley_2004 | not_relevant | 0 | 0 | The study investigates the effect of saw palmetto supplementation on CYP450 enzyme activity (drug-drug interaction potential), not the effect of a genetic variant on the pharmacokinetics or pharmacodynamics of saw palmetto itself. |
| popPK | Hill_2004 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cell growth and apoptosis, not a pharmacokinetic study, and contains no disposition parameters. |
| popPK | Ikuomola_2026 | irrelevant | 0 | 0 | The paper is a narrative review on the reproductive health effects of gamma-sitosterol, a component of saw palmetto, and does not report any pharmacokinetic parameters for saw palmetto. |
| popPK | Izzo_2009 | irrelevant | 0 | 0 | This is a systematic review of drug interactions, and it explicitly states that no interactions have been reported for saw palmetto, providing no pharmacokinetic parameters. |
| PGx | Izzo_2009 | not_relevant | 0 | 0 | The paper is a systematic review of drug-herb interactions and does not report pharmacogenomic effects on saw palmetto PK/PD parameters. |
| popPK | Jiang_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of a multi-ingredient supplement's anti-cancer effects on cell lines, containing no pharmacokinetic data for saw palmetto. |
| popPK | Katz_2002 | irrelevant | 0 | 0 | The paper is a review of botanical approaches to prostate health and does not report any quantitative pharmacokinetic parameters for saw palmetto. |
| popPK | Krishnamoorthi_2024 | irrelevant | 0 | 0 | The paper is a review of ethnopharmacological treatments for BPH and does not report any quantitative pharmacokinetic parameters for saw palmetto. |
| popPK | Loretz_2020 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic evaluation of CYP3A inhibitory potential, not a pharmacokinetic study reporting disposition parameters for saw palmetto. |
| popPK | Markowitz_2003 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of probe drugs (dextromethorphan and alprazolam) to assess CYP enzyme activity, not the pharmacokinetic parameters of saw palmetto itself. |
| PGx | Markowitz_2003 | not_relevant | 0 | 0 | The study investigates the effect of saw palmetto on CYP450 enzyme activity (drug-drug interaction potential) in normal volunteers, not the effect of a gene variant on saw palmetto's PK/PD. |
| popPK | Marks_2000 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of saw palmetto for BPH and does not report any pharmacokinetic parameters. |
| popPK | Marks_2001 | irrelevant | 0 | 0 | The study measures prostatic tissue androgen levels (testosterone/DHT) to assess mechanism of action, not the pharmacokinetic disposition parameters (CL, V, ka, etc.) of saw palmetto itself. |
| popPK | Miller_1998 | irrelevant | 0 | 0 | The paper is a review of drug-herb interactions and does not report any quantitative pharmacokinetic parameters for saw palmetto. |
| popPK | Mohamed_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of UGT1A1 enzyme inhibition by saw palmetto extracts, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Mohamed_2010 | not_relevant | 0 | 0 | The paper investigates the inhibitory effect of saw palmetto on UGT1A1 enzyme activity in vitro, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of saw palmetto. |
| popPK | Mohamed_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme inhibition (UGT) by saw palmetto extracts, not a pharmacokinetic study reporting disposition parameters for saw palmetto. |
| PGx | Mooiman_2013 | not_relevant | 0 | 0 | The paper investigates the effect of milk thistle components on PXR/CYP3A4 induction and does not report any pharmacogenomic effects on the PK or PD of saw palmetto. |
| popPK | Mooiman_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP3A4 inhibition by saw palmetto, not a pharmacokinetic study reporting disposition parameters for saw palmetto itself. |
| PGx | Mooiman_2014 | not_relevant | 0 | 0 | The paper investigates the effect of saw palmetto on CYP3A4 metabolism of other drugs, not the effect of a gene variant on the PK/PD of saw palmetto itself. |
| popPK | Oki_2005 | irrelevant | 0 | 0 | The study investigates urodynamic effects and receptor binding activity, not pharmacokinetic parameters. |
| popPK | Pais_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assay measuring enzyme inhibition potency (IC50), not a pharmacokinetic study reporting disposition parameters. |
| popPK | Pavone_2010 | irrelevant | 0 | 0 | The study is a clinical efficacy and safety trial for lower urinary tract symptoms and does not report any pharmacokinetic parameters. |
| popPK | Sens-Albert_2024 | irrelevant | 0 | 0 | The study investigates the mechanism of action (prostate weight, gene expression, cell cycle) of saw palmetto extracts in rats and human cells, but does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Shi_2012 | irrelevant | 0 | 0 | This is a review article summarizing drug interactions and does not report original quantitative pharmacokinetic parameters for saw palmetto. |
| popPK | Wadsworth_2007 | irrelevant | 0 | 0 | The study is a mechanistic/toxicology investigation in mice measuring androgen levels and tumor histology, not a pharmacokinetic study reporting disposition parameters for saw palmetto. |
| popPK | Wagner_1984 | irrelevant | 0 | 0 | The paper discusses the immunostimulant action of polysaccharides from various plants, including *Sabal serrulata* (saw palmetto), but contains no pharmacokinetic data or disposition parameters. |
| popPK | Wagner_1985 | irrelevant | 0 | 0 | The paper discusses the immunostimulating properties of polysaccharides from various plants, including *Sabal serrulata* (saw palmetto), but contains no pharmacokinetic data or disposition parameters. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The paper is a review of dietary supplements' effects on coagulation and does not report quantitative pharmacokinetic parameters for saw palmetto. |
| popPK | Wanwimolruk_2014 | irrelevant | 0 | 0 | The paper is a review of herbal drug interactions focusing on CYP enzyme modulation, and saw palmetto is mentioned only as a herb unlikely to affect the pharmacokinetics of other drugs, with no PK parameters for saw palmetto itself reported. |
| PGx | Wanwimolruk_2014 | not_relevant | 0 | 0 | The paper is a review of herbal drug interactions involving CYP enzymes and does not report pharmacogenomic effects (gene variants) on the PK/PD of saw palmetto. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsaw_palmetto%5D&amp;body=Drug%3A%20saw_palmetto%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_saw_palmetto%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
