<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;4-(2-Aminoethyl)Benzenesulfonyl Fluoride&quot;}]"></div>

# 4-(2-Aminoethyl)Benzenesulfonyl Fluoride

- **generic name:** 4-(2-Aminoethyl)Benzenesulfonyl Fluoride
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB07347](https://go.drugbank.com/drugs/DB07347) · **PubChem:** [CID 1701](https://pubchem.ncbi.nlm.nih.gov/compound/1701)
- **molar mass:** 203.234 g/mol (C8H10FNO2S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/AEBSF">Wikipedia</a></small></p>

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
| 2026-12-17 03:08 | 0:51 | 0/0/0 | 0/0/0 | 0/0/0 | 1,898/230 | einfracz / qwen4.0-35b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 34 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chen_2014.pdf` | Chen W et al., A fast and simple approach to the quant…, Biotechnology letters (2014) | pd | 4 | [10.1007/s10529-013-1365-5](https://doi.org/10.1007/s10529-013-1365-5) | [24101248](https://www.ncbi.nlm.nih.gov/pubmed/24101248) | metadata signals extractable PD data (IC50) |
| `Hirata_2005.pdf` | Hirata J et al., Coupling of size-exclusion chromatograp…, Journal of chromatography. A (2005) | pd | 4 | [10.1016/j.chroma.2005.05.016](https://doi.org/10.1016/j.chroma.2005.05.016) | [16038203](https://www.ncbi.nlm.nih.gov/pubmed/16038203) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-17 03:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Andrews_2000 | irrelevant | 0 | 0 | This is an in vitro enzymology study examining AEBSF's inhibition of phospholipase D activity; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Beek_2015 | irrelevant | 0 | 0 | AEBSF is used as a serine protease inhibitor in an in vitro fertilization study on porcine oocytes; no pharmacokinetic parameters are reported. |
| popPK | Cai_2019 | irrelevant | 0 | 0 | This is an analytical chemistry method development paper for quantifying AEBSF impurities in bioprocessing, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Chen_2014 | irrelevant | 0 | 0 | The paper is about a coagulation assay method; 4-(2-aminoethyl)benzenesulfonyl fluoride is used only as a thrombin inhibitor for assay validation (IC50), with no pharmacokinetic parameters reported. |
| popPK | Crauste-Manciet_1997 | irrelevant | 0 | 0 | The paper studies cefpodoxime-proxetil hydrolysis, not 4_2_aminoethylbenzenesulfonyl_fluoride; no PK parameters for the target drug are present. |
| popPK | Fioroni_1995 | irrelevant | 0 | 0 | The paper studies triphenylphosphite neuropathy in hens with PMSF as a modulator; 4_2_aminoethylbenzenesulfonyl_fluoride is not the subject drug and no quantitative PK parameters are reported. |
| popPK | Hatakawa_2021 | irrelevant | 0 | 0 | 4-(2-aminoethyl)benzenesulfonyl fluoride is only mentioned as a serine protease inhibitor used to test ANA-TA9 activity; it is not the subject drug and no PK parameters are reported for it. |
| popPK | Hirata_2005 | irrelevant | 0 | 0 | This is an analytical chemistry paper about enzyme inhibition assays; AEBSF is used as a protease inhibitor, not studied for pharmacokinetic disposition parameters. |
| popPK | Huang_2018 | irrelevant | 0 | 0 | This is a chemical hydrolysis kinetics study of AEBSF in cell-culture media, not a pharmacokinetic study in any organism; no disposition parameters (CL, V, Q, ka) are reported. |
| popPK | Kasana_2007 | irrelevant | 0 | 0 | Phenylmethanesulfonyl fluoride is mentioned only as a protease inhibitor in an enzymology study of a bacterial protease; no pharmacokinetic study or disposition parameters are present. |
| popPK | Kasana_2008 | irrelevant | 0 | 0 | The paper is about isolation of a psychrotrophic Acinetobacter sp. and its alkaline lipase; phenylmethanesulfonyl fluoride (PMSF) is mentioned only as an enzyme inhibitor, not as a drug studied pharmacokinetically. |
| popPK | Katragadda_2006 | irrelevant | 0 | 0 | 4-(2-aminoethyl)-benzenesulfonyl-fluoride is used only as an enzyme inhibitor (PEFABLOC SC) to study acyclovir prodrug hydrolysis; no PK parameters for it are reported. |
| popPK | Lotti_1999 | irrelevant | 0 | 0 | This paper studies organophosphate-induced delayed polyneuropathy and esterase inhibitors; 4_2_aminoethylbenzenesulfonyl_fluoride (PMSF) is only mentioned as a promoter of axonopathy, not as a subject of any pharmacokinetic study, and no PK parameters are reported. |
| popPK | Mikawa_2019 | irrelevant | 0 | 0 | AEBSF is used only as a serine protease inhibitor in a biochemical study of amyloid-beta degrading activity; no pharmacokinetic parameters are reported. |
| popPK | Nichols_2021 | irrelevant | 0 | 0 | This is an in vitro study on trout liver S9 assays using phenylmethylsulfonyl fluoride (PMSF) as a protease inhibitor, not 4-(2-aminoethyl)benzenesulfonyl fluoride as a subject drug; no PK parameters are reported. |
| popPK | Pemberton_2006 | irrelevant | 0 | 0 | This paper is about mouse mast cell proteases and their clearance; 4_2_aminoethylbenzenesulfonyl_fluoride is not mentioned or studied at all. |
| popPK | Rabito_1985 | irrelevant | 0 | 0 | Phenylmethylsulfonyl fluoride (PMSF) is used only as a reagent to inactivate kallikrein for radiolabeling; it is not studied as a drug and no PK parameters for 4-aminoethylbenzenesulfonyl fluoride are reported. |
| popPK | Rahman_2020 | irrelevant | 0 | 0 | This is an in vitro study on bovine endometrial cells and MMP clearance; phenylmethanesulfonyl fluoride is mentioned only as a serine proteinase inhibitor, not as a dosed drug with PK parameters. |
| popPK | Ratnatilaka_2016 | irrelevant | 0 | 0 | The paper studies curcumin diethyl disuccinate and curcumin pharmacokinetics in rats; PMSF (phenylmethanesulfonyl fluoride) is used only as an esterase inhibitor in sample preparation, not as the study drug. |
| popPK | Reichel_2010 | irrelevant | 1 | 0 | 4-(2-aminoethyl)benzenesulfonyl fluoride is only mentioned as an MRP4 inhibitor in a transport study of fluo-cAMP; no PK parameters for the subject drug are reported. |
| popPK | Shi_2018 | irrelevant | 0 | 0 | The paper is about sulprostone (a prostaglandin E2 analogue), not 4_2_aminoethylbenzenesulfonyl_fluoride; the drug of interest is not studied here. |
| popPK | Slomiany_1993 | irrelevant | 0 | 0 | This paper is about salivary protease and mucin degradation related to dental caries; it has no connection to 4_2_aminoethylbenzenesulfonyl_fluoride and contains no pharmacokinetic parameters. |
| popPK | Smith_1990 | irrelevant | 0 | 0 | The study concerns zomepirac and its acyl glucuronide metabolite; PMSF (phenylmethylsulfonyl fluoride) is used as an esterase inhibitor tool compound, not as the subject drug 4_2_aminoethylbenzenesulfonyl_fluoride. |
| popPK | Sun_2018 | irrelevant | 0 | 0 | The drug studied is triamcinolone hexacetonide/acetonide; phenylmethanesulfonyl fluoride (PMSF) is merely an esterase inhibitor used to stabilize samples, not the subject drug. |
| popPK | Sung_2017 | irrelevant | 0 | 0 | This paper studies norepinephrine transporter trafficking and has nothing to do with 4_2_aminoethylbenzenesulfonyl_fluoride or any pharmacokinetic parameters. |
| popPK | Watanabe_1999 | irrelevant | 0 | 0 | PMSF is used only as an enzyme inhibitor to potentiate anandamide's pharmacological effects; no PK parameters for 4_2_aminoethylbenzenesulfonyl_fluoride are reported. |
| popPK | Weiland_2009 | irrelevant | 0 | 0 | 4-(2-aminoethyl)-benzenesulfonyl fluoride is used only as a serine protease inhibitor in a mechanistic apoptosis study; no pharmacokinetic parameters are reported. |
| popPK | Xie_1998 | irrelevant | 0 | 0 | The paper studies dipterex (an organophosphate insecticide) in hens, not 4-aminoethylbenzenesulfonyl fluoride; no PK parameters for the target compound are reported. |
| popPK | Zarnowski_2007 | irrelevant | 0 | 0 | 4-(2-aminoethyl)benzenesulfonyl fluoride is used only as a protease inhibitor in a microbiology study of Histoplasma capsulatum; no pharmacokinetic parameters are reported. |
| PGx | Zarnowski_2007 | not_relevant | 0 | 0 | 4-(2-aminoethyl)benzenesulfonyl fluoride is used only as a protease inhibitor in an in vitro enzymology study of Histoplasma capsulatum; no pharmacokinetic or pharmacodynamic parameter of a drug is measured in relation to any gene variant. |
| popPK | Zhang_2027 | irrelevant | 0 | 0 | AEBSF is used as a protease inhibitor excipient in an LNP formulation for osteoarthritis; no pharmacokinetic study or disposition parameters are reported. |
| PGx | de_2007 | not_relevant | 0 | 0 | The paper uses 4-(2-aminoethyl)benzenesulfonyl fluoride only as a tool inhibitor of ABCC4-mediated cGMP transport in erythrocyte vesicles; it does not report any pharmacogenomic effect (gene variant/genotype/phenotype) on a PK or PD parameter of this compound. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B4_2_aminoethylbenzenesulfonyl_fluoride%5D&amp;body=Drug%3A%204_2_aminoethylbenzenesulfonyl_fluoride%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_4_2_aminoethylbenzenesulfonyl_fluoride%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
