<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Mevinolinic acid&quot;}]"></div>

# Mevinolinic acid

- **generic name:** Mevinolinic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03785](https://go.drugbank.com/drugs/DB03785) · **PubChem:** [CID 64727](https://pubchem.ncbi.nlm.nih.gov/compound/64727)
- **molar mass:** 422.5549 g/mol (C24H38O6) — DrugBank

## popPK records

_not available_

## ADME sites

Tissue mappings from not captured. Compare drugs in [Sites & interactions](sites?drugs=mevinolinic_acid).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `SLCO1B1` substrate | not captured |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 18:53 | 6:17 | 0/0/0 | 0/0/0 | 0/0/0 | 139,416/7,578 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 50 matched, 75 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_13 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pan_1991.pdf` | Pan HY et al., Pharmacokinetic interaction between pro…, British journal of clinical… (1991) | popPK | 10 | [10.1111/j.1365-2125.1991.tb05590.x](https://doi.org/10.1111/j.1365-2125.1991.tb05590.x) | [1907839](https://pubmed.ncbi.nlm.nih.gov/1907839) | The study reports pharmacokinetic parameters (AUC changes) for lovastatin acid (mevinolinic acid) in humans, but specific numeric values for clearance, volume, or half-life are not present in the provided evidence. |
| `Sun_2002.pdf` | Sun JX et al., Comparative pharmacokinetics of lovasta…, Journal of clinical pharmac… (2002) | popPK | 10 | [10.1177/00912700222011111](https://doi.org/10.1177/00912700222011111) | [11831543](https://pubmed.ncbi.nlm.nih.gov/11831543) | The study reports pharmacokinetics for lovastatin acid (mevinolinic acid), but the evidence provided contains only relative bioavailability percentages and lacks specific quantitative disposition parameters (CL, V, t1/2) or compartmental model values. |
| `Zhao_2017.pdf` | Zhao G et al., Effect of polymorphisms in CYP3A4, PPAR…, Pharmacogenomics (2017) | popPK | 10 | [10.2217/pgs.16.31](https://doi.org/10.2217/pgs.16.31) | [27967318](https://pubmed.ncbi.nlm.nih.gov/27967318) | The study reports pharmacokinetic parameters (AUC, Cmax) for lovastatin acid (mevinolinic acid) in humans, but the specific numeric values are not present in the provided evidence, only relative changes (e.g., "twofold higher", "50% lower"). |
| `Bergdahl_2003.pdf` | Bergdahl A et al., Lovastatin induces relaxation and inhib…, Pharmacology & toxicology (2003) | pd | 4 | [10.1034/j.1600-0773.2003.930304.x](https://doi.org/10.1034/j.1600-0773.2003.930304.x) | [12969437](https://www.ncbi.nlm.nih.gov/pubmed/12969437) | metadata signals extractable PD data (IC50) |
| `Keskitalo_2009.pdf` | Keskitalo JE et al., No significant effect of ABCB1 haplotyp…, British journal of clinical… (2009) | pgx | 8 | [10.1111/j.1365-2125.2009.03440.x](https://doi.org/10.1111/j.1365-2125.2009.03440.x) | [19694740](https://www.ncbi.nlm.nih.gov/pubmed/19694740) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Neuvonen_2008.pdf` | Neuvonen PJ et al., Pharmacokinetic comparison of the poten…, Clinical pharmacokinetics (2008) | pgx | 8 | [10.2165/00003088-200847070-00003](https://doi.org/10.2165/00003088-200847070-00003) | [18563955](https://www.ncbi.nlm.nih.gov/pubmed/18563955) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Tornio_2015.pdf` | Tornio A et al., SLCO1B1 polymorphism markedly affects t…, Pharmacogenetics and genomi… (2015) | pgx | 8 | [10.1097/FPC.0000000000000148](https://doi.org/10.1097/FPC.0000000000000148) | [26020121](https://www.ncbi.nlm.nih.gov/pubmed/26020121) | metadata signals extractable PGX data (SLCO1B1, PK/PD-context) |
| `Yin_2012.pdf` | Yin OQ et al., Impact of CYP2D6 polymorphisms on the p…, European journal of clinica… (2012) | pgx | 8 | [10.1007/s00228-011-1202-5](https://doi.org/10.1007/s00228-011-1202-5) | [22281720](https://www.ncbi.nlm.nih.gov/pubmed/22281720) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Chen_2005.pdf` | Chen C et al., Differential interaction of 3-hydroxy-3…, Drug metabolism and disposi… (2005) | pgx | 7 | [10.1124/dmd.104.002477](https://doi.org/10.1124/dmd.104.002477) | [15616150](https://www.ncbi.nlm.nih.gov/pubmed/15616150) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Kantola_1998.pdf` | Kantola T et al., Grapefruit juice greatly increases seru…, Clinical pharmacology and t… (1998) | pgx | 7 | [10.1016/S0009-9236(98)90034-0](https://doi.org/10.1016/S0009-9236(98)90034-0) | [9585793](https://www.ncbi.nlm.nih.gov/pubmed/9585793) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Kivistö_1998.pdf` | Kivistö KT et al., Different effects of itraconazole on th…, British journal of clinical… (1998) | pgx | 7 | [10.1046/j.1365-2125.1998.00034.x](https://doi.org/10.1046/j.1365-2125.1998.00034.x) | [9690949](https://www.ncbi.nlm.nih.gov/pubmed/9690949) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Neuvonen_1996.pdf` | Neuvonen PJ et al., Itraconazole drastically increases plas…, Clinical pharmacology and t… (1996) | pgx | 7 | [10.1016/S0009-9236(96)90167-8](https://doi.org/10.1016/S0009-9236(96)90167-8) | [8689812](https://www.ncbi.nlm.nih.gov/pubmed/8689812) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Rogers_1999.pdf` | Rogers JD et al., Grapefruit juice has minimal effects on…, Clinical pharmacology and t… (1999) | pgx | 7 | [10.1053/cp.1999.v66.a101208](https://doi.org/10.1053/cp.1999.v66.a101208) | [10546919](https://www.ncbi.nlm.nih.gov/pubmed/10546919) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-15 18:53 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bilheimer_1983 | irrelevant | 0 | 0 | The paper discusses the mechanism of action (LDL receptor stimulation) and clinical efficacy in FH heterozygotes, but does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for mevinolinic acid. |
| popPK | Bilheimer_1983_2 | irrelevant | 0 | 0 | The study measures the pharmacodynamics of mevinolin on LDL clearance, not the pharmacokinetic parameters (CL, V, ka) of mevinolin itself. |
| popPK | Bilheimer_2004 | irrelevant | 0 | 0 | no_text gate: only 153 chars of text extracted (&lt; 400) |
| popPK | Bucher_2002 | irrelevant | 0 | 0 | The study investigates lovastatin, not mevinolinic acid (simvastatin), and reports no data for the target drug. |
| popPK | Buxbaum_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of Alzheimer's amyloid formation using lovastatin acid, not a pharmacokinetic study of mevinolinic acid. |
| popPK | Buxbaum_2002 | irrelevant | 0 | 0 | The study focuses on the effect of lovastatin on beta-amyloid peptide formation and does not report pharmacokinetic parameters for mevinolinic acid. |
| popPK | Chan_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of leflunomide (and its metabolite A77 1726), not mevinolinic acid. |
| PGx | Chen_2005 | not_relevant | 0 | 0 | The study examines transporter interactions of statins (atorvastatin, lovastatin, simvastatin, pravastatin) but does not mention mevinolinic acid or report pharmacogenomic effects on its PK/PD parameters. |
| popPK | Chen_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lovastatin (and its metabolite lovastatin acid), not mevinolinic acid (mevinolin). |
| PGx | Chen_2012 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (gemfibrozil, nifedipine) and in vitro enzyme inhibition, but does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Davidson_2002 | irrelevant | 0 | 0 | The study investigates lovastatin, not mevinolinic acid (pravastatin), and reports no parameters for the target drug. |
| popPK | East_1986 | irrelevant | 0 | 0 | The paper is a clinical case report focusing on lipid profile changes (cholesterol/triglycerides) and LDL production/clearance rates, not the pharmacokinetic disposition parameters (CL, V, ka) of mevinolinic acid itself. |
| popPK | East_1986_2 | irrelevant | 0 | 0 | The paper reports clinical efficacy (lipid levels) in a single patient, not pharmacokinetic parameters (CL, V, t1/2) for mevinolinic acid. |
| popPK | Feng_2018 | irrelevant | 0 | 0 | The study focuses on lovastatin acid (a different drug), not mevinolinic acid (pravastatin). |
| popPK | Gilch_2007 | irrelevant | 0 | 0 | The paper is a mechanistic study on prion diseases where mevinolin is used as a tool to alter protein localization, not a pharmacokinetic study of mevinolin. |
| popPK | Guo_2016 | irrelevant | 0 | 0 | The study focuses on lovastatin and its metabolite lovastatin acid, not mevinolinic acid (pravastatin). |
| PGx | Kantola_1998 | not_relevant | 0 | 0 | The paper reports a drug-food interaction (grapefruit juice) affecting lovastatin PK, not a pharmacogenomic effect based on gene variants. |
| popPK | Kasiske_1988 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of mevinolin on renal function and lipid levels in rats, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for mevinolin. |
| popPK | Keskitalo_2009 | irrelevant | 0 | 0 | no_text gate: only 123 chars of text extracted (&lt; 400) |
| PGx | Keskitalo_2009 | not_relevant | 0 | 0 | The study reports no significant effect of ABCB1 haplotypes on the pharmacokinetics of the listed statins, including lovastatin (mevinolinic acid). |
| popPK | Kivistö_1998 | irrelevant | 0 | 0 | no_text gate: only 87 chars of text extracted (&lt; 400) |
| PGx | Kivistö_1998 | not_relevant | 0 | 0 | The paper discusses the drug-drug interaction between itraconazole and fluvastatin/lovastatin, not the pharmacogenomics of mevinolinic acid. |
| popPK | Kovanen_1981 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of LDL receptors and LDL clearance in dogs, using mevinolin as a treatment agent rather than measuring the pharmacokinetic parameters of mevinolin itself. |
| popPK | Kunze_2015 | irrelevant | 0 | 0 | The study focuses on other statins (atorvastatin, simvastatin, etc.) and does not report pharmacokinetic parameters for mevinolinic acid (lovastatin acid is mentioned, but mevinolinic acid is not the subject). |
| popPK | Kyrklund_2001 | irrelevant | 2 | 0 | The study reports relative changes (percentages) in AUC and Cmax for lovastatin acid (a metabolite of lovastatin, not mevinolinic acid) rather than absolute quantitative PK parameters for the target drug. |
| popPK | Lamson_2002 | irrelevant | 0 | 0 | The study evaluates lovastatin, which is a different drug from mevinolinic acid (simvastatin). |
| PGx | Li_2020 | not_relevant | 0 | 0 | The paper investigates formulation effects (solid dispersion and kaempferol co-administration) on lovastatin bioavailability, not the impact of genetic variants or genotypes. |
| PGx | Liu_2008 | not_relevant | 0 | 0 | The study compares pharmacokinetics between species (pigs vs. humans) and does not investigate the effect of human gene variants or genotypes on lovastatin PK/PD. |
| popPK | Menon_2007 | irrelevant | 0 | 0 | The study investigates lovastatin and niacin, not mevinolinic acid (pravastatin). |
| popPK | Mosley_1989 | irrelevant | 0 | 0 | The study focuses on the tissue-selective inhibition of cholesterol biosynthesis by HMG-CoA reductase inhibitors (lovastatin, simvastatin, pravastatin) and does not report pharmacokinetic parameters for mevinolinic acid. |
| PGx | Neuvonen_1996 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (itraconazole inhibiting CYP3A4) affecting lovastatin PK, not a pharmacogenomic effect (gene variant/genotype) on mevinolinic acid. |
| popPK | Neuvonen_2008 | irrelevant | 0 | 0 | no_text gate: only 121 chars of text extracted (&lt; 400) |
| PGx | Neuvonen_2008 | not_relevant | 0 | 0 | The paper compares the pharmacokinetics of different statins but does not report pharmacogenomic effects (gene variants) on mevinolinic acid. |
| popPK | Pan_1990 | irrelevant | 0 | 0 | The study investigates pravastatin and lovastatin, not mevinolinic acid (lovastatin is a different statin). |
| popPK | Pan_1991 | relevant | 10 | 0 | The study reports pharmacokinetic parameters (AUC changes) for lovastatin acid (mevinolinic acid) in humans, but specific numeric values for clearance, volume, or half-life are not present in the provided evidence. |
| popPK | Peng_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lovastatin and its metabolite lovastatin acid, not mevinolinic acid (pravastatin). |
| popPK | Rogers_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lovastatin and midazolam, not mevinolinic acid (simvastatin). |
| PGx | Rogers_1999 | not_relevant | 0 | 0 | The paper investigates the effect of grapefruit juice (a food-drug interaction) on lovastatin pharmacokinetics, not the effect of a gene variant or genotype. |
| popPK | Schneck_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rosuvastatin, not mevinolinic acid (lovastatin acid). |
| popPK | Sun_2002 | relevant | 10 | 2 | The study reports pharmacokinetics for lovastatin acid (mevinolinic acid), but the evidence provided contains only relative bioavailability percentages and lacks specific quantitative disposition parameters (CL, V, t1/2) or compartmental model values. |
| popPK | Tobert_1987 | irrelevant | 0 | 0 | The paper is a review discussing the mechanism and clinical efficacy of HMG-CoA reductase inhibitors, but it does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for mevinolinic acid. |
| popPK | Tornio_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lovastatin acid, not mevinolinic acid (simvastatin acid). |
| PGx | Transon_1996 | not_relevant | 0 | 0 | The paper studies CYP inhibition by statins (fluvastatin, lovastatin, etc.) but does not report pharmacogenomic effects on the PK/PD of mevinolinic acid. |
| popPK | Vega_1986 | irrelevant | 0 | 0 | The study focuses on LDL receptor binding and clearance in hypercholesterolemic patients, using mevinolin only as a therapeutic intervention, and does not report pharmacokinetic parameters for mevinolinic acid. |
| popPK | Vildhede_2026 | irrelevant | 0 | 0 | The paper focuses on a general framework for predicting hepatic clearance of ECCS class 1B drugs and does not report specific pharmacokinetic parameters for mevinolinic acid. |
| popPK | Wujian_2015 | irrelevant | 0 | 0 | The paper describes a bioanalytical method for lovastatin and lovastatin acid, not mevinolinic acid (simvastatin acid), and does not report PK parameters. |
| popPK | Yin_2012 | irrelevant | 0 | 0 | no_text gate: only 88 chars of text extracted (&lt; 400) |
| popPK | Zhao_2017 | relevant | 10 | 2 | The study reports pharmacokinetic parameters (AUC, Cmax) for lovastatin acid (mevinolinic acid) in humans, but the specific numeric values are not present in the provided evidence, only relative changes (e.g., "twofold higher", "50% lower"). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmevinolinic_acid%5D&amp;body=Drug%3A%20mevinolinic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mevinolinic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
