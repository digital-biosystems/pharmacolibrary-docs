<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Benzylamine&quot;}]"></div>

# Benzylamine

- **generic name:** Benzylamine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02464](https://go.drugbank.com/drugs/DB02464) · **PubChem:** [CID 7504](https://pubchem.ncbi.nlm.nih.gov/compound/7504)
- **molar mass:** 107.1531 g/mol (C7H9N) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Benzylamine">Wikipedia</a></small></p>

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
| 2026-12-17 06:32 | 3:42 | 0/0/0 | 0/0/0 | 0/0/0 | 283,384/10,620 | einfracz / qwen4.0-35b | 4 | 1/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 133 matched, 71 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Eriksson_1984.pdf` | Eriksson M et al., Inhibition of monoamine oxidase and sem…, Naunyn-Schmiedeberg's archi… (1984) | pd | 4 | [10.1007/BF00506236](https://doi.org/10.1007/BF00506236) | [6514011](https://www.ncbi.nlm.nih.gov/pubmed/6514011) | metadata signals extractable PD data (IC50) |
| `Glauser_1993.pdf` | Glauser TA et al., Human liver microsomal thiol methyltran…, Xenobiotica; the fate of fo… (1993) | pd | 4 | [10.3109/00498259309059403](https://doi.org/10.3109/00498259309059403) | [8212739](https://www.ncbi.nlm.nih.gov/pubmed/8212739) | metadata signals extractable PD data (IC50) |
| `Liu_2015.pdf` | Liu C et al., Human Liver Cytochrome P450 Enzymes and…, Drug metabolism and disposi… (2015) | pgx | 7 | [10.1124/dmd.115.064949](https://doi.org/10.1124/dmd.115.064949) | [26220948](https://www.ncbi.nlm.nih.gov/pubmed/26220948) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |

<sub>queue written 2026-12-17 06:32 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ametovski_2020 | irrelevant | 0 | 0 | Benzylamine is only mentioned as a structural building block for synthetic cannabinoid receptor agonists; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Apparsundaram_2008 | irrelevant | 0 | 0 | Benzylamine appears only as part of a radioligand name (DASB) used for in-vitro SERT binding assays; no pharmacokinetic study or disposition parameters for benzylamine are reported. |
| popPK | Banchelli_1990 | irrelevant | 0 | 0 | This is a biochemical pharmacology study of an amine oxidase inhibitor (B24), not a pharmacokinetic study of benzylamine; benzylamine is merely a substrate used to measure enzyme inhibition, and no PK disposition parameters are reported. |
| popPK | Buffoni_1989 | irrelevant | 0 | 0 | This is an in-vitro enzyme inhibition study of SSAO activity in rabbit lung and heart tissue, not a pharmacokinetic study reporting disposition parameters for benzylamine. |
| popPK | Bugge_2014 | irrelevant | 0 | 0 | This paper is about thienopyrimidine EGFR inhibitors and has no connection to benzylamine pharmacokinetics. |
| popPK | Chalon_2006 | irrelevant | 0 | 0 | Benzylamine appears only as part of the drug name "N,N-dimethyl-2-(2-amino-4-methylphenyl thio)benzylamine" used as a comparator in binding assays; the study is about a PET dopamine transporter ligand (LBT-999), not benzylamine pharmacokinetics. |
| popPK | Chen_2021 | irrelevant | 0 | 0 | Benzylamine here refers to a benzylamine chemical moiety/derivative in drug design, not the drug benzylamine; no pharmacokinetic parameters are reported. |
| popPK | Cheng_2001 | irrelevant | 0 | 0 | Benzylamine is merely a chemical fragment in the name of fendiline; the study is an in-vitro calcium signaling experiment with no pharmacokinetic parameters. |
| popPK | DeLorenzo_2011 | irrelevant | 0 | 0 | Benzylamine appears only as part of the radioligand name (11C-DASB) used for serotonin transporter PET imaging; the study drug is SEP-225289, not benzylamine, and no PK parameters for benzylamine are reported. |
| popPK | Eeda_2019 | irrelevant | 0 | 0 | This is a medicinal chemistry paper on PPARγ partial agonists; benzylamine is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Eriksson_1984 | irrelevant | 0 | 0 | This is an in vitro enzyme inhibition study of mexiletine and related compounds on MAO and SSAO; benzylamine is merely a substrate for benzylamine oxidase, not a drug studied pharmacokinetically. |
| popPK | Ganske_2016 | irrelevant | 0 | 0 | Benzylamine is only mentioned as a chemical substituent (p-aminobenzylamine) in cellulose carbamate synthesis; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Ghorab_2010 | irrelevant | 0 | 0 | Benzylamine is merely a synthetic reagent used to prepare pyrazolopyrimidine derivatives; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Glauser_1993 | irrelevant | 0 | 0 | This is an in-vitro enzyme inhibition study of benzylamine as an inhibitor of thiol methyltransferase, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Gotteland_1995 | irrelevant | 0 | 0 | Benzylamine is merely the chemical scaffold/derivative base for synthesized compounds; no pharmacokinetic disposition parameters are reported for benzylamine itself. |
| popPK | Guang_2006 | irrelevant | 0 | 0 | Benzylamine is used only as a substrate for MAO-B enzyme assay (Km value), not as a drug in a pharmacokinetic study; no disposition parameters are reported. |
| popPK | Guzior_2015 | irrelevant | 0 | 0 | Benzylamine is only mentioned as a chemical moiety (N-benzylamine) in designed compounds, not as a dosed drug; no pharmacokinetic parameters are reported. |
| popPK | Holt_1992 | irrelevant | 0 | 0 | This is an in-vitro enzyme inhibition study of procarbazine metabolites on amine oxidases; benzylamine is merely a substrate, not the studied drug, and no pharmacokinetic parameters are reported. |
| popPK | Holt_2004 | irrelevant | 0 | 0 | This is an in vitro enzymology study of allosteric modulation of amine oxidase by imidazoline ligands; benzylamine is merely a substrate for the enzyme, not a dosed drug with pharmacokinetic disposition parameters. |
| popPK | Huang_2002 | irrelevant | 0 | 0 | Benzylamine appears only as a chemical class descriptor ("-dimethyl-2-(arylthio)benzylamine") for PET radiotracers; no pharmacokinetic study of benzylamine as a drug is presented. |
| popPK | Huang_2016 | irrelevant | 0 | 0 | Benzylamine is used only as a substrate for MAO enzyme activity assay; no pharmacokinetic disposition parameters are reported. |
| popPK | Jackson_1974 | irrelevant | 1 | 0 | This is an in vitro intestinal transport study of weak electrolytes across rat jejunum; benzylamine is one of several compounds studied for transmural flux, not a pharmacokinetic disposition study with CL, V, or compartmental parameters. |
| popPK | Jia_2025 | irrelevant | 0 | 0 | Benzylamine here is merely a chemical substituent in synthesized PAD inhibitors, not a dosed drug; no pharmacokinetic parameters are reported. |
| popPK | Kaspersen_2014 | irrelevant | 0 | 0 | This paper is about EGFR tyrosine kinase inhibitors (pyrrolopyrimidine derivatives) and has nothing to do with benzylamine pharmacokinetics. |
| popPK | Kenakin_1976 | irrelevant | 0 | 0 | This is an in-vitro pharmacological study on guinea pig ileum examining receptor blockade by haloalkylamines; no pharmacokinetic disposition parameters for benzylamine are reported. |
| popPK | Khatri_2016 | irrelevant | 0 | 0 | Benzylamine is used only as an in vitro substrate for MAO-B enzyme assays; the study reports enzyme kinetics (Km, Vmax, IC50) for curcumin and ellagic acid inhibition, not pharmacokinetic disposition parameters for benzylamine as a drug. |
| popPK | Kim_2003 | irrelevant | 0 | 0 | Benzylamine is only mentioned as a synthetic starting reagent in a Mannich condensation; no pharmacokinetic study or disposition parameters are reported. |
| PGx | Kurtis_2011 | not_relevant | 0 | 0 | This is a pure enzymology/biochemistry study of E. coli copper amine oxidase variants and substrate specificity, not a pharmacogenomic study reporting how a human gene variant affects a PK or PD parameter of benzylamine as a drug in a biological system. |
| popPK | Lai_1979 | irrelevant | 0 | 0 | Benzylamine is only mentioned as a MAO inhibitor used to probe DMN-demethylase activity; no PK parameters for benzylamine are reported. |
| PGx | Lee_1999 | not_relevant | 0 | 0 | Benzylamine is mentioned only as a TMT inhibitor in an in vitro S-methylation study of 2-mercaptopyrazine; no pharmacogenomic effect on any PK/PD parameter of benzylamine is reported. |
| popPK | Lee_2001 | irrelevant | 0 | 0 | Benzylamine is used only as a substrate in an in-vitro MAO-B enzyme inhibition assay; no pharmacokinetic study or disposition parameters for benzylamine are reported. |
| popPK | Li_2019 | irrelevant | 0 | 0 | Benzylamine is used only as a substrate for SSAO enzyme activity assays; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for benzylamine. |
| PGx | Liu_2015 | not_relevant | 0 | 0 | Paper studies clopidogrel metabolism, not benzylamine; no pharmacogenomic effect on any PK/PD parameter of benzylamine is reported. |
| popPK | Liu_2017 | irrelevant | 0 | 0 | Benzylamine is only used as a substrate for semicarbazide-sensitive amine oxidase in an in vitro enzyme inhibition study of acetohydroxamic acid; no pharmacokinetic parameters for benzylamine are reported. |
| popPK | Lowenthal_1978 | irrelevant | 0 | 0 | Benzylamine is only mentioned as part of the chemical name of a different compound (MK-447); no pharmacokinetic parameters for benzylamine are reported. |
| popPK | Lundberg_2005 | irrelevant | 0 | 0 | Benzylamine appears only as part of the radioligand name (11C-MADAM, a serotonin transporter PET ligand); no pharmacokinetic disposition parameters for benzylamine as a drug are reported. |
| popPK | Lv_2019 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthesis paper about novel flavone Mannich base derivatives with antibacterial activity; benzylamine is merely a structural moiety, not a dosed drug with PK parameters. |
| popPK | Ma_2007 | irrelevant | 0 | 0 | Benzylamine is only mentioned as a synthetic reagent in a 1,4-addition step; no PK study of benzylamine is reported. |
| popPK | Mibu_2018 | irrelevant | 0 | 0 | This is a synthetic chemistry paper on triazine derivatives containing benzylamine moieties as building blocks, with anti-HSV-1 activity screening; no pharmacokinetic study or disposition parameters for benzylamine are reported. |
| popPK | Newman-Tancredi_2007 | irrelevant | 0 | 0 | This is an in vitro receptor binding/efficacy study of F15063 (which contains "benzylamine" in its chemical name but is not benzylamine itself); no pharmacokinetic parameters are reported. |
| popPK | Novikov_2010 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthesis paper about anti-HIV and anti-EBV uracil derivatives; benzylamine is merely a reagent used in synthesis, not a drug studied pharmacokinetically. |
| popPK | Nye_2008 | irrelevant | 0 | 0 | Benzylamine is only part of the chemical name of the PET radioligand 11C-HOMADAM; the study is about SERT binding in the brain, not systemic pharmacokinetics of benzylamine as a drug. |
| popPK | Pomeroy_2024 | irrelevant | 0 | 0 | Benzylamine here is a chemical scaffold class for anti-amoebic drug discovery, not a drug whose pharmacokinetic disposition parameters are reported. |
| popPK | Scow_1986 | irrelevant | 0 | 0 | This is a soil mineralization study, not a pharmacokinetic study; benzylamine is merely one of several organic compounds tested for mineralization kinetics in soil, with no disposition parameters (CL, V, Q, ka) reported. |
| PGx | Serý_2006 | not_relevant | 2 | 3 | Benzylamine is mentioned only as a known MAO-B substrate; the study examines MAO-B genotype vs. postoperative pain intensity, not a PK or PD parameter of benzylamine itself. |
| popPK | Sherwood_2024 | irrelevant | 0 | 0 | This is a structure-activity relationship study of norpsilocin analogues using mouse head-twitch response and in vitro receptor binding; benzylamine is not the subject drug and no pharmacokinetic disposition parameters are reported. |
| popPK | Sun_2020 | irrelevant | 0 | 0 | This is a herbicide/agrochemical paper about N-benzyl-isoxazole carboxamides; benzylamine is merely a synthetic starting material, not a pharmacokinetic subject. |
| popPK | Tezel_2012 | irrelevant | 0 | 0 | Benzylamine is only mentioned as a compound tested and NOT detected as a biotransformation intermediate; this is a microbial biodegradation study with no pharmacokinetic parameters for benzylamine. |
| popPK | Velarde_1999 | irrelevant | 0 | 0 | This is an in-vitro cytotoxicity study using Caco-2 cells; benzylamine is only one of several amines tested for toxicity, with no pharmacokinetic parameters reported. |
| popPK | Wan_2023 | irrelevant | 0 | 0 | Benzylamine is only mentioned as a structural hybrid component (DNP-benzylamine hybrids) in a medicinal chemistry/synthesis study; no pharmacokinetic parameters are reported. |
| popPK | Warawa_1975 | irrelevant | 0 | 0 | Benzylamine is only mentioned as a reagent to form a Schiff base in a synthesis; the study is about diuretic activity of a different compound with no PK parameters. |
| popPK | Wijma_2017 | irrelevant | 0 | 0 | Benzylamine appears only as an internal standard (fosfomycin-13C3 benzylamine) for fosfomycin quantification; the study is about fosfomycin, not benzylamine PK. |
| popPK | Winne_1987 | irrelevant | 1 | 0 | Benzylamine is only one of many test substances used to estimate unstirred-layer diffusion resistance in rat jejunum; no quantitative PK disposition parameters (CL, V, Q, ka) are reported for benzylamine. |
| popPK | Zablocki_1993 | irrelevant | 0 | 0 | Benzylamine is mentioned only as a low-potency comparator compound in a structure-activity study of platelet GP IIb-IIIa inhibitors; no pharmacokinetic study of benzylamine as a drug. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | Benzylamine is used only as a synthetic reagent in organic chemistry; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | Benzylamine here is merely a chemical scaffold name in a medicinal chemistry paper about PD-1/PD-L1 inhibitors; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | Benzylamine here is merely a chemical scaffold name in a medicinal chemistry paper about PD-1/PD-L1 inhibitors; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Zhu_2013 | irrelevant | 0 | 0 | This paper is about radiolabeling synthesis of a PET imaging agent for serotonin transporters; benzylamine is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Zhu_2022 | irrelevant | 0 | 0 | Benzylamine is only mentioned as a structural side chain in aldose reductase inhibitor design; no pharmacokinetic study or disposition parameters are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbenzylamine%5D&amp;body=Drug%3A%20benzylamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_benzylamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
