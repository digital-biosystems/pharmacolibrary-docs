<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Mirodenafil&quot;}]"></div>

# Mirodenafil

- **generic name:** Mirodenafil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11792](https://go.drugbank.com/drugs/DB11792) · **PubChem:** [CID 12001014](https://pubchem.ncbi.nlm.nih.gov/compound/12001014)
- **molar mass:** 531.67 g/mol (C26H37N5O5S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Mirodenafil">Wikipedia</a></small></p>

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
| 2026-12-16 12:53 | 1:12 | 0/0/0 | 0/0/0 | 0/0/0 | 19,732/322 | einfracz / qwen4.0-35b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 30 matched, 31 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_10 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Noh_2012.pdf` | Noh YH et al., Assessment of the influence of severe r…, International journal of cl… (2012) | popPK | 9 | [10.5414/CP201721](https://doi.org/10.5414/CP201721) | [23006442](https://pubmed.ncbi.nlm.nih.gov/23006442) | Human single-dose PK study of mirodenafil reporting numeric terminal half-life and apparent clearance values with confidence intervals in renal impairment and healthy groups. |
| `Choi_2009.pdf` | Choi YH et al., Dose-dependent pharmacokinetics and fir…, Biopharmaceutics & drug dis… (2009) | popPK | 8 | [10.1002/bdd.669](https://doi.org/10.1002/bdd.669) | [19639551](https://pubmed.ncbi.nlm.nih.gov/19639551) | Rat pharmacokinetic study of mirodenafil and its metabolites with some numeric values (F, first-pass effects, binding), but core disposition parameters like CL and V are not provided in the evidence. |
| `Choi_2009_2.pdf` | Choi YH et al., Faster clearance of mirodenafil in rats…, The Journal of pharmacy and… (2009) | popPK | 8 | [10.1211/jpp/61.10.0008](https://doi.org/10.1211/jpp/61.10.0008) | [19814864](https://pubmed.ncbi.nlm.nih.gov/19814864) | Rat pharmacokinetic study of mirodenafil with clearance and AUC changes reported only as percentage differences, without absolute numeric parameter values in the provided evidence. |
| `Lee_2010.pdf` | Lee YS et al., Pharmacokinetics of mirodenafil and its…, Xenobiotica; the fate of fo… (2010) | popPK | 8 | [10.3109/00498250903380975](https://doi.org/10.3109/00498250903380975) | [19929308](https://pubmed.ncbi.nlm.nih.gov/19929308) | Rat PK study of mirodenafil and its metabolites, but the evidence gives only AUC percent changes and no numeric CL/V/ka or model parameter values. |
| `Lee_2011.pdf` | Lee YS et al., Pharmacokinetics of mirodenafil and its…, Biopharmaceutics & drug dis… (2011) | popPK | 8 | [10.1002/bdd.737](https://doi.org/10.1002/bdd.737) | [21162118](https://pubmed.ncbi.nlm.nih.gov/21162118) | Rat pharmacokinetic study of mirodenafil and its metabolites reporting clearance and AUC comparisons, but no actual numeric parameter values are provided in the evidence. |
| `Yoo_2007.pdf` | Yoo HH et al., Pharmacokinetics and tissue distributio…, Acta pharmacologica Sinica (2007) | popPK | 8 | [10.1111/j.1745-7254.2007.00611.x](https://doi.org/10.1111/j.1745-7254.2007.00611.x) | [17640490](https://pubmed.ncbi.nlm.nih.gov/17640490) | Rat pharmacokinetic study of SK-3530 (mirodenafil) with IV and oral dosing, but the abstract provides no numeric disposition parameter values such as CL, V, or half-life. |
| `Kim_2009.pdf` | Kim BH et al., Influence of alcohol on the hemodynamic…, Clinical therapeutics (2009) | popPK | 6 | [10.1016/j.clinthera.2009.06.008](https://doi.org/10.1016/j.clinthera.2009.06.008) | [19695390](https://pubmed.ncbi.nlm.nih.gov/19695390) | Human mirodenafil PK study, but only AUC values are provided; no clearance, volume, ka, Q, or compartmental/population-PK parameter values appear in the evidence. |
| `Kim_2012.pdf` | Kim TK et al., Validated LC-MS/MS method for the deter…, Arzneimittel-Forschung (2012) | popPK | 6 | [10.1055/s-0032-1312665](https://doi.org/10.1055/s-0032-1312665) | [22692776](https://pubmed.ncbi.nlm.nih.gov/22692776) | Rat pharmacokinetic study of mirodenafil base versus hydrochloride salt, but only qualitative Cmax/AUC/Tmax comparisons are given with no numeric disposition parameter values in the evidence. |
| `Shin_2009.pdf` | Shin KH et al., The effects of ketoconazole and rifampi…, Clinical therapeutics (2009) | popPK | 6 | [10.1016/j.clinthera.2009.12.012](https://doi.org/10.1016/j.clinthera.2009.12.012) | [20110038](https://pubmed.ncbi.nlm.nih.gov/20110038) | Human noncompartmental PK study of mirodenafil with only AUC fold-changes reported; no numeric CL, V, ka, or compartmental parameter values are provided. |
| `Lee_2008.pdf` | Lee HS et al., Identification of cytochrome P450 enzym…, Xenobiotica; the fate of fo… (2008) | pgx | 7 | [10.1080/00498250701708521](https://doi.org/10.1080/00498250701708521) | [18098061](https://www.ncbi.nlm.nih.gov/pubmed/18098061) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-16 12:53 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bruzziches_2013 | irrelevant | 0 | 0 | Review of PDE5 inhibitors for erectile dysfunction with no original quantitative mirodenafil pharmacokinetic parameter values. |
| popPK | Cho_2016 | irrelevant | 1 | 0 | This is an efficacy/safety review of mirodenafil with no original quantitative pharmacokinetic disposition parameters or model values provided. |
| popPK | Choi_2009 | relevant | 8 | 3 | Rat pharmacokinetic study of mirodenafil and its metabolites with some numeric values (F, first-pass effects, binding), but core disposition parameters like CL and V are not provided in the evidence. |
| popPK | Choi_2009_2 | relevant | 8 | 3 | Rat pharmacokinetic study of mirodenafil with clearance and AUC changes reported only as percentage differences, without absolute numeric parameter values in the provided evidence. |
| PGx | Choi_2010 | not_relevant | 0 | 0 | Rat study using chemical CYP inducers/inhibitors, not gene variants/genotypes/phenotypes; no pharmacogenomic effect on mirodenafil PK/PD. |
| popPK | Gu_2012 | irrelevant | 1 | 0 | Hemodynamic interaction study reporting only blood pressure and pulse rate changes, with no pharmacokinetic disposition parameters for mirodenafil. |
| PGx | Jung_2008 | not_relevant | 0 | 0 | The study evaluates mirodenafil efficacy in spinal cord-injured rabbits but does not investigate any gene variant, genotype, or phenotype effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Kedia_2013 | irrelevant | 0 | 0 | Review of avanafil with mirodenafil only mentioned in passing and no mirodenafil PK parameter values provided. |
| popPK | Kim_2009 | relevant | 6 | 2 | Human mirodenafil PK study, but only AUC values are provided; no clearance, volume, ka, Q, or compartmental/population-PK parameter values appear in the evidence. |
| popPK | Kim_2012 | relevant | 6 | 1 | Rat pharmacokinetic study of mirodenafil base versus hydrochloride salt, but only qualitative Cmax/AUC/Tmax comparisons are given with no numeric disposition parameter values in the evidence. |
| popPK | Lee_2008 | irrelevant | 1 | 1 | In-vitro CYP identification/inhibition study in human liver microsomes with IC50 values only; no mirodenafil disposition parameters (CL, V, ka, or compartmental model) are reported. |
| PGx | Lee_2008 | not_relevant | 0 | 0 | In vitro CYP identification and inhibition study; no gene variant/genotype/phenotype effect on mirodenafil PK/PD parameters is reported. |
| popPK | Lee_2010 | relevant | 8 | 2 | Rat PK study of mirodenafil and its metabolites, but the evidence gives only AUC percent changes and no numeric CL/V/ka or model parameter values. |
| PGx | Lee_2010 | not_relevant | 2 | 7 | Reports altered mirodenafil PK in diabetic rats with CYP expression changes, but no gene variant/genotype/phenotype pharmacogenomic comparison. |
| popPK | Lee_2011 | relevant | 8 | 2 | Rat pharmacokinetic study of mirodenafil and its metabolites reporting clearance and AUC comparisons, but no actual numeric parameter values are provided in the evidence. |
| popPK | Melchiode_2023 | irrelevant | 1 | 0 | Review article on PDE5 inhibitors with no original quantitative mirodenafil PK parameter values provided. |
| popPK | Renard_2015 | irrelevant | 0 | 0 | The study reports population PK parameters for imatinib and interactions with sildenafil/bosentan, not mirodenafil. |
| popPK | Shim_2016 | irrelevant | 3 | 1 | Rat tissue-distribution study reporting only qualitative concentration comparisons and tissue-to-plasma ratios, with no numeric compartmental or population-PK disposition parameters provided. |
| popPK | Shin_2009 | relevant | 6 | 2 | Human noncompartmental PK study of mirodenafil with only AUC fold-changes reported; no numeric CL, V, ka, or compartmental parameter values are provided. |
| PGx | Shin_2009 | not_relevant | 0 | 0 | The study examines drug-drug interactions with ketoconazole and rifampicin, not pharmacogenomic effects of gene variants, genotypes, or phenotypes on mirodenafil PK/PD. |
| popPK | Shodmonova_2021 | irrelevant | 1 | 0 | Review article on PDE-5 inhibitors with no original quantitative mirodenafil PK parameter values provided in the evidence. |
| popPK | Song_2022 | irrelevant | 0 | 0 | This is an immunoassay study for detecting PDE-5 inhibitor adulteration in foods, with no pharmacokinetic parameters for mirodenafil. |
| popPK | Yoo_2007 | relevant | 8 | 2 | Rat pharmacokinetic study of SK-3530 (mirodenafil) with IV and oral dosing, but the abstract provides no numeric disposition parameter values such as CL, V, or half-life. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmirodenafil%5D&amp;body=Drug%3A%20mirodenafil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mirodenafil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
