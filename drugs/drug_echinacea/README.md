<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Echinacea&quot;}]"></div>

# Echinacea

- **generic name:** Echinacea
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14240](https://go.drugbank.com/drugs/DB14240) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Echinacea">Wikipedia</a></small></p>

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
| 2026-12-15 10:20 | 17:50 | 0/0/0 | 0/0/0 | 0/0/0 | 422,530/19,450 | einfracz / qwen3.8-27b | 10 | 1/9 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 450 matched, 174 returned
- **screened:** 12  ·  **relevant:** 8
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_32 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gan_2016.pdf` | Gan C et al., Simultaneous determination and pharmaco…, Journal of separation scien… (2016) | popPK | 10 | [10.1002/jssc.201600051](https://doi.org/10.1002/jssc.201600051) | [26924074](https://pubmed.ncbi.nlm.nih.gov/26924074) | The paper describes a pharmacokinetic study of Echinacea purpurea components in rats, but the specific numeric parameter values (CL, V, t1/2, etc.) are not present in the provided abstract/evidence. |
| `Wang_2016.pdf` | Wang Y et al., Pharmacokinetics, tissue distribution,…, Journal of chromatography.… (2016) | popPK | 10 | [10.1016/j.jchromb.2016.07.045](https://doi.org/10.1016/j.jchromb.2016.07.045) | [27479684](https://pubmed.ncbi.nlm.nih.gov/27479684) | The study reports quantitative pharmacokinetic parameters (t1/2, MRT, AUC) for chicoric acid, a major active constituent of Echinacea purpurea, in rats. |
| `Ardjomand-Woelkart_2011.pdf` | Ardjomand-Woelkart K et al., Absolute/relative bioavailability and m…, Planta medica (2011) | popPK | 9 | [10.1055/s-0030-1271120](https://doi.org/10.1055/s-0030-1271120) | [21604240](https://pubmed.ncbi.nlm.nih.gov/21604240) | The study reports quantitative pharmacokinetic parameters (AUC, bioavailability, half-life) for tetraenes, the main bioactive constituents of Echinacea, in rats. |
| `Guiotto_2008.pdf` | Guiotto P et al., Pharmacokinetics and immunomodulatory e…, Phytomedicine : internation… (2008) | popPK | 9 | [10.1016/j.phymed.2008.05.003](https://doi.org/10.1016/j.phymed.2008.05.003) | [18583121](https://pubmed.ncbi.nlm.nih.gov/18583121) | The study reports a population PK model for echinacea alkamides in humans, but specific numeric values for clearance, volume, or half-life are not explicitly listed in the provided text (only Cmax, Tmax, and absorption half-life are given). |
| `Matthias_2005.pdf` | Matthias A et al., Echinacea alkamide disposition and phar…, Life sciences (2005) | popPK | 9 | [10.1016/j.lfs.2005.04.009](https://doi.org/10.1016/j.lfs.2005.04.009) | [15919096](https://pubmed.ncbi.nlm.nih.gov/15919096) | The study reports PK parameters for echinacea alkamides in humans, but specific quantitative values for clearance, volume, or half-life are not present in the provided text, only Cmax and Tmax. |
| `Woelkart_2005.pdf` | Woelkart K et al., Bioavailability and pharmacokinetics of…, Journal of clinical pharmac… (2005) | popPK | 9 | [10.1177/0091270004273493](https://doi.org/10.1177/0091270004273493) | [15901750](https://pubmed.ncbi.nlm.nih.gov/15901750) | The study reports pharmacokinetics of echinacea constituents (alkamides) in humans, but the evidence only provides Cmax and Tmax, lacking standard disposition parameters like clearance, volume, or half-life. |
| `Woelkart_2009.pdf` | Woelkart K et al., Pharmacokinetics and tissue distributio…, Planta medica (2009) | popPK | 9 | [10.1055/s-0029-1185631](https://doi.org/10.1055/s-0029-1185631) | [19399718](https://pubmed.ncbi.nlm.nih.gov/19399718) | The study reports quantitative PK parameters (Cmax, Tmax, AUC, half-life, MRT) for echinacea alkamides in rats, with values explicitly stated in the abstract. |
| `DallAcqua_2015.pdf` | Dall'Acqua S et al., Pharmacokinetics and immunomodulatory e…, European journal of pharmac… (2015) | popPK | 8 | [10.1016/j.ejpb.2015.09.021](https://doi.org/10.1016/j.ejpb.2015.09.021) | [26455420](https://pubmed.ncbi.nlm.nih.gov/26455420) | The study reports pharmacokinetic data for echinacea (tetraene) in humans, but specific numeric parameter values (CL, V, t1/2) are not present in the provided text, only a qualitative comparison of bioavailability. |
| `DallAcqua_2019.pdf` | Dall'Acqua S et al., Combined extracts of Echinacea angustif…, Phytomedicine : internation… (2019) | popPK | 8 | [10.1016/j.phymed.2019.153090](https://doi.org/10.1016/j.phymed.2019.153090) | [31557666](https://pubmed.ncbi.nlm.nih.gov/31557666) | The study reports pharmacokinetic data for echinacea (tetraene) in humans, but the evidence provided only lists peak concentrations (Cmax) and time to peak (tmax), lacking the specific disposition parameters (CL, V, ka) required for a full population-PK model. |
| `Jeong_2024.pdf` | Jeong JS et al., Oral toxicity and genotoxicity assessme…, Toxicological research (2024) | popPK | 8 | [10.1007/s43188-024-00238-z](https://doi.org/10.1007/s43188-024-00238-z) | [39678074](https://pubmed.ncbi.nlm.nih.gov/39678074) | The study reports the pharmacokinetic profile of chicoric acid (a major active ingredient of Echinacea) in rats, but specific numeric disposition parameters (CL, V, t1/2) are not present in the provided text, only bioavailability and qualitative dose-proportionality. |
| `Matthias_2007.pdf` | Matthias A et al., Comparison of Echinacea alkylamide phar…, Phytomedicine : internation… (2007) | popPK | 8 | [10.1016/j.phymed.2006.12.021](https://doi.org/10.1016/j.phymed.2006.12.021) | [17289362](https://pubmed.ncbi.nlm.nih.gov/17289362) | The study reports echinacea alkylamide pharmacokinetics in humans, but the specific numeric values for T(1/2), AUC, and C(max) are not present in the provided text, only qualitative comparisons and T(max) values. |
| `Woelkart_2006.pdf` | Woelkart K et al., Bioavailability and pharmacokinetics of…, International journal of cl… (2006) | popPK | 8 | [10.5414/cpp44401](https://doi.org/10.5414/cpp44401) | [16995328](https://pubmed.ncbi.nlm.nih.gov/16995328) | The study reports pharmacokinetic parameters (Cmax, Tmax) for echinacea alkamides in humans, but lacks full disposition parameters like clearance or volume. |
| `Woelkart_2008.pdf` | Woelkart K et al., Pharmacokinetics of the main alkamides…, Planta medica (2008) | popPK | 8 | [10.1055/s-2008-1034284](https://doi.org/10.1055/s-2008-1034284) | [18240099](https://pubmed.ncbi.nlm.nih.gov/18240099) | The study reports quantitative PK parameters (Cmax, AUC) for echinacea alkamides in humans, but lacks explicit clearance, volume, or half-life values. |
| `Grappe_2014.pdf` | Grappe F et al., In vitro inhibitory effects of herbal s…, Drug metabolism and drug in… (2014) | pd | 5 | [10.1515/dmdi-2014-0017](https://doi.org/10.1515/dmdi-2014-0017) | [25153228](https://www.ncbi.nlm.nih.gov/pubmed/25153228) | metadata signals extractable PD data (IC50) |
| `Albassam_2015.pdf` | Albassam AA et al., Inhibitory effect of six herbal extract…, Xenobiotica; the fate of fo… (2015) | pd | 4 | [10.3109/00498254.2014.989935](https://doi.org/10.3109/00498254.2014.989935) | [25430798](https://www.ncbi.nlm.nih.gov/pubmed/25430798) | metadata signals extractable PD data (IC50) |
| `Awortwe_2015.pdf` | Awortwe C et al., Echinacea purpurea up-regulates CYP1A2,…, Xenobiotica; the fate of fo… (2015) | pd | 4 | [10.3109/00498254.2014.973930](https://doi.org/10.3109/00498254.2014.973930) | [25377539](https://www.ncbi.nlm.nih.gov/pubmed/25377539) | metadata signals extractable PD data (EC50) |
| `Budzinski_2000.pdf` | Budzinski JW et al., An in vitro evaluation of human cytochr…, Phytomedicine : internation… (2000) | pd | 4 | [10.1016/S0944-7113(00)80044-6](https://doi.org/10.1016/S0944-7113(00)80044-6) | [10969720](https://www.ncbi.nlm.nih.gov/pubmed/10969720) | metadata signals extractable PD data (IC50) |
| `Facino_1993.pdf` | Facino RM et al., Direct characterization of caffeoyl est…, Farmaco (Societa chimica it… (1993) | pd | 4 |  | [8117383](https://www.ncbi.nlm.nih.gov/pubmed/8117383) | metadata signals extractable PD data (IC50) |
| `Abdul_2010.pdf` | Abdul MI et al., Pharmacokinetic and pharmacodynamic int…, British journal of clinical… (2010) | pgx | 8 | [10.1111/j.1365-2125.2010.03620.x](https://doi.org/10.1111/j.1365-2125.2010.03620.x) | [20573086](https://www.ncbi.nlm.nih.gov/pubmed/20573086) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Gorski_2004.pdf` | Gorski JC et al., The effect of echinacea (Echinacea purp…, Clinical pharmacology and t… (2004) | pgx | 8 | [10.1016/j.clpt.2003.09.013](https://doi.org/10.1016/j.clpt.2003.09.013) | [14749695](https://www.ncbi.nlm.nih.gov/pubmed/14749695) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Matura_2022.pdf` | Matura JM et al., Dietary supplements, cytochrome metabol…, Irish journal of medical sc… (2022) | pgx | 8 | [10.1007/s11845-021-02828-4](https://doi.org/10.1007/s11845-021-02828-4) | [34734388](https://www.ncbi.nlm.nih.gov/pubmed/34734388) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Ahmed_2026.pdf` | Ahmed SH et al., Transcript-Level Modulation of Drug-Met…, Current pharmaceutical desi… (2026) | pgx | 7 | [10.2174/0113816128427960251223105542](https://doi.org/10.2174/0113816128427960251223105542) | [42227392](https://www.ncbi.nlm.nih.gov/pubmed/42227392) | metadata signals extractable PGX data (Cyp3a1, PK/PD-context) |
| `Awortwe_2019.pdf` | Awortwe C et al., Interaction of herbal products with pre…, Pharmacological research (2019) | pgx | 7 | [10.1016/j.phrs.2019.01.028](https://doi.org/10.1016/j.phrs.2019.01.028) | [30660822](https://www.ncbi.nlm.nih.gov/pubmed/30660822) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Freeman_2008.pdf` | Freeman C et al., A critical evaluation of drug interacti…, Molecular nutrition & food… (2008) | pgx | 7 | [10.1002/mnfr.200700113](https://doi.org/10.1002/mnfr.200700113) | [18618481](https://www.ncbi.nlm.nih.gov/pubmed/18618481) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Goey_2013.pdf` | Goey AK et al., The effect of Echinacea purpurea on the…, British journal of clinical… (2013) | pgx | 7 | [10.1111/bcp.12159](https://doi.org/10.1111/bcp.12159) | [23701184](https://www.ncbi.nlm.nih.gov/pubmed/23701184) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Haefeli_2014.pdf` | Haefeli WE et al., Drug interactions with phytotherapeutic…, Expert opinion on drug meta… (2014) | pgx | 7 | [10.1517/17425255.2014.873786](https://doi.org/10.1517/17425255.2014.873786) | [24387348](https://www.ncbi.nlm.nih.gov/pubmed/24387348) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `He_2011.pdf` | He SM et al., ADME properties of herbal medicines in…, Current pharmaceutical desi… (2011) | pgx | 7 | [10.2174/138161211795164194](https://doi.org/10.2174/138161211795164194) | [21385154](https://www.ncbi.nlm.nih.gov/pubmed/21385154) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Hellum_2007.pdf` | Hellum BH et al., The induction of CYP1A2, CYP2D6 and CYP…, Basic & clinical pharmacolo… (2007) | pgx | 7 | [10.1111/j.1742-7843.2007.00011.x](https://doi.org/10.1111/j.1742-7843.2007.00011.x) | [17214607](https://www.ncbi.nlm.nih.gov/pubmed/17214607) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Hellum_2008.pdf` | Hellum BH et al., In vitro inhibition of CYP3A4 metabolis…, Basic & clinical pharmacolo… (2008) | pgx | 7 | [10.1111/j.1742-7843.2008.00227.x](https://doi.org/10.1111/j.1742-7843.2008.00227.x) | [18331390](https://www.ncbi.nlm.nih.gov/pubmed/18331390) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Hermann_2012.pdf` | Hermann R et al., Clinical evidence of herbal drugs as pe…, Planta medica (2012) | pgx | 7 | [10.1055/s-0032-1315117](https://doi.org/10.1055/s-0032-1315117) | [22855269](https://www.ncbi.nlm.nih.gov/pubmed/22855269) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Izzo_2009.pdf` | Izzo AA et al., Interactions between herbal medicines a…, Drugs (2009) | pgx | 7 | [10.2165/11317010-000000000-00000](https://doi.org/10.2165/11317010-000000000-00000) | [19719333](https://www.ncbi.nlm.nih.gov/pubmed/19719333) | metadata signals extractable PGX data (CYP2E1, PK/PD-context) |
| `Unger_2010.pdf` | Unger M, [Pharmacokinetic drug interactions by h…, Wiener medizinische Wochens… (2010) | pgx | 7 | [10.1007/s10354-010-0848-4](https://doi.org/10.1007/s10354-010-0848-4) | [21170698](https://www.ncbi.nlm.nih.gov/pubmed/21170698) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |

<sub>queue written 2026-12-15 10:19 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdul_2010 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of warfarin (the subject drug) to assess interaction with echinacea, rather than reporting PK parameters for echinacea itself. |
| PGx | Abdul_2010 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (echinacea/policosanol with warfarin) in healthy subjects, not pharmacogenomic effects of gene variants on echinacea PK/PD. |
| popPK | Ahmed_2026 | irrelevant | 0 | 0 | The study measures gene expression (qPCR) and histology, not pharmacokinetic parameters like clearance or volume. |
| PGx | Ahmed_2026 | not_relevant | 0 | 0 | The paper investigates herb-drug interactions (enzyme modulation) in rats, not the effect of human gene variants on echinacea pharmacokinetics or pharmacodynamics. |
| PGx | Ardjomand-Woelkart_2016 | not_relevant | 0 | 0 | The paper is a safety review of Echinacea and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Awortwe_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of gene expression and enzyme induction, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Awortwe_2015 | not_relevant | 0 | 0 | The paper describes the effect of echinacea on gene expression (drug effect on genes), not the effect of a gene variant on echinacea's pharmacokinetics or pharmacodynamics. |
| popPK | Awortwe_2019 | irrelevant | 0 | 0 | This is a systematic review and meta-analysis of herb-drug interactions where echinacea is a co-administered agent affecting midazolam, not a study reporting echinacea's own pharmacokinetic parameters. |
| PGx | Awortwe_2019 | not_relevant | 0 | 0 | The paper reports a pharmacokinetic interaction between echinacea and midazolam, but it does not report a pharmacogenomic effect (gene variant/genotype) on the parameters. |
| PGx | Awortwe_2021 | not_relevant | 0 | 0 | The study investigates the interaction of echinacea compounds with drug transporters (ABCB1/ABCG2) in cell lines, not the effect of a human gene variant on echinacea's PK or PD. |
| popPK | Bajwa_2012 | irrelevant | 0 | 0 | The paper is a general literature review on herbal medicines in perioperative care and does not report specific quantitative pharmacokinetic parameters for echinacea. |
| popPK | Bauer_1988 | irrelevant | 0 | 0 | The study focuses on immunological activity (phagocytosis) and HPLC analysis, not pharmacokinetic parameters. |
| popPK | Bisht_2022 | irrelevant | 0 | 0 | The paper is a review of liquorice (Glycyrrhiza glabra) and does not study echinacea or report any pharmacokinetic parameters. |
| popPK | Boonen_2010 | irrelevant | 0 | 0 | The study investigates the transdermal pharmacokinetics of spilanthol from Spilanthes acmella, not echinacea, and is an in vitro Franz diffusion cell study. |
| PGx | Budzinski_2000 | not_relevant | 0 | 0 | The paper evaluates CYP3A4 inhibition by herbal extracts in vitro and does not report pharmacogenomic effects on echinacea PK/PD parameters. |
| PGx | Colombo_2014 | not_relevant | 0 | 0 | The paper discusses drug-herb interactions affecting cyclosporine PK, not the pharmacogenomics of echinacea itself. |
| popPK | DallAcqua_2015 | relevant | 8 | 2 | The study reports pharmacokinetic data for echinacea (tetraene) in humans, but specific numeric parameter values (CL, V, t1/2) are not present in the provided text, only a qualitative comparison of bioavailability. |
| popPK | DallAcqua_2019 | relevant | 8 | 4 | The study reports pharmacokinetic data for echinacea (tetraene) in humans, but the evidence provided only lists peak concentrations (Cmax) and time to peak (tmax), lacking the specific disposition parameters (CL, V, ka) required for a full population-PK model. |
| popPK | De_2019 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of echinacea for reducing relapse of genital warts, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Djuv_2013 | irrelevant | 0 | 0 | The study is a cross-sectional survey of herbal use prevalence and does not report any pharmacokinetic parameters for echinacea. |
| popPK | Fasinu_2019 | irrelevant | 0 | 0 | The paper is a review of herb-drug interactions with chemotherapeutic agents and does not report quantitative pharmacokinetic parameters for echinacea itself. |
| PGx | Feltrin_2019 | not_relevant | 0 | 0 | The study investigates the effect of Echinacea extracts on CYP gene expression in cell lines, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of Echinacea. |
| PGx | Feltrin_2020 | not_relevant | 0 | 0 | The paper evaluates herb-drug interactions (CYP inhibition) of Echinacea, not the effect of a gene variant on Echinacea's PK/PD. |
| PGx | Freeman_2008 | not_relevant | 0 | 0 | The paper reviews drug-herb interactions (CYP450) but does not report any pharmacogenomic effects (gene variants) on echinacea PK/PD parameters. |
| popPK | Gajula_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drugs favipiravir and atazanavir, not for echinacea itself, which serves only as a co-administered herbal supplement. |
| popPK | Gan_2016 | relevant | 10 | 0 | The paper describes a pharmacokinetic study of Echinacea purpurea components in rats, but the specific numeric parameter values (CL, V, t1/2, etc.) are not present in the provided abstract/evidence. |
| popPK | Goey_2013 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of docetaxel (the subject drug) to assess the effect of echinacea as a co-administered agent, rather than measuring echinacea's own disposition parameters. |
| PGx | Goey_2013 | not_relevant | 0 | 0 | The paper investigates the effect of Echinacea on the pharmacokinetics of docetaxel, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of Echinacea. |
| popPK | Gorski_2004 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of probe drugs (midazolam, caffeine, etc.) to assess echinacea's effect on CYP enzymes, rather than reporting the pharmacokinetic parameters of echinacea itself. |
| PGx | Gorski_2004 | not_relevant | 0 | 0 | The paper investigates the effect of echinacea on CYP450 activity, not the effect of a gene variant on echinacea's PK/PD. |
| popPK | Guiotto_2008 | relevant | 9 | 4 | The study reports a population PK model for echinacea alkamides in humans, but specific numeric values for clearance, volume, or half-life are not explicitly listed in the provided text (only Cmax, Tmax, and absorption half-life are given). |
| popPK | Gurley_2008 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of digoxin (the subject drug) to assess the effect of Echinacea as a co-administered botanical, rather than measuring the pharmacokinetic parameters of Echinacea itself. |
| PGx | Haefeli_2014 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions involving echinacea, not pharmacogenomic effects of gene variants on echinacea's PK/PD. |
| PGx | Hafner-Blumenstiel_2011 | not_relevant | 0 | 0 | The paper discusses general herbal drug-drug interactions and adverse reactions, specifically mentioning Echinacea's potential to decrease immunosuppressant effects, but it does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Hansen_2008 | not_relevant | 0 | 0 | The paper reports in vitro CYP3A4 inhibition by Echinacea but does not investigate any gene variants or genotypes (pharmacogenomics). |
| popPK | He_2010 | irrelevant | 1 | 0 | This is a review article that discusses echinacea only as one of many herbal medicines without providing original quantitative pharmacokinetic parameter values. |
| PGx | He_2011 | not_relevant | 0 | 0 | The paper is a general review of ADME properties of herbal medicines and does not report specific pharmacogenomic effects on echinacea PK/PD parameters. |
| PGx | Hellum_2007 | not_relevant | 0 | 0 | The paper investigates the in vitro inhibitory potential of herbal products on CYP2D6, but does not report any pharmacogenomic effects (gene variants) on the PK or PD of echinacea. |
| PGx | Hellum_2007_2 | not_relevant | 0 | 0 | The study investigates the effect of herbal products on CYP enzyme activity in vitro, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of echinacea. |
| PGx | Hellum_2008 | not_relevant | 0 | 0 | The paper investigates in vitro herb-drug interactions (CYP3A4/P-gp inhibition) and does not report any pharmacogenomic effects (gene variants) on echinacea's PK or PD. |
| PGx | Hermann_2012 | not_relevant | 0 | 0 | The paper is a systematic review of herb-drug interactions and does not report pharmacogenomic effects (gene variants) on echinacea PK/PD. |
| popPK | Izzo_2009 | irrelevant | 0 | 0 | This is a systematic review of drug interactions where echinacea is a co-administered agent affecting probe drugs, not a study reporting echinacea's own pharmacokinetic parameters. |
| PGx | Izzo_2009 | not_relevant | 0 | 0 | The paper is a systematic review of drug-herb interactions and does not report pharmacogenomic effects on echinacea PK/PD parameters. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review on probiotic-plant bioactive synergy and does not report quantitative pharmacokinetic parameters for echinacea. |
| popPK | Jeong_2024 | relevant | 8 | 2 | The study reports the pharmacokinetic profile of chicoric acid (a major active ingredient of Echinacea) in rats, but specific numeric disposition parameters (CL, V, t1/2) are not present in the provided text, only bioavailability and qualitative dose-proportionality. |
| popPK | Kolev_2022 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of Echinacea for preventing viral infections, not a pharmacokinetic study, and contains no quantitative disposition parameters. |
| PGx | Kolev_2022 | not_relevant | 0 | 0 | The paper reports clinical efficacy of Echinacea but contains no pharmacogenomic data or analysis of gene variants affecting PK/PD parameters. |
| popPK | Korcan_2025 | irrelevant | 0 | 0 | The study focuses on the in-vitro antimicrobial and antioxidant properties of Echinacea extracts and molecular docking, containing no pharmacokinetic data. |
| popPK | Kotula_2026 | irrelevant | 0 | 0 | The paper is a narrative review of phytochemical diversity and bioactivity, explicitly noting that pharmacokinetics are a future priority, and contains no quantitative PK parameters. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | The paper is a review of echinacoside (a specific compound from Echinacea) focusing on neurological applications and general pharmacokinetic issues, but it does not report original quantitative PK parameters for the drug Echinacea itself. |
| popPK | Majnooni_2020 | irrelevant | 0 | 0 | The paper is a review of phytochemicals for lung injury and does not report any pharmacokinetic parameters for echinacea. |
| popPK | Matthias_2005 | relevant | 9 | 2 | The study reports PK parameters for echinacea alkamides in humans, but specific quantitative values for clearance, volume, or half-life are not present in the provided text, only Cmax and Tmax. |
| popPK | Matthias_2005_2 | irrelevant | 4 | 0 | The study reports qualitative detection and concentration-time profiles for echinacea constituents but does not provide quantitative compartmental PK parameters (CL, V, ka) in the text, and the in-vitro Caco-2 data are not in vivo PK. |
| popPK | Matthias_2007 | relevant | 8 | 2 | The study reports echinacea alkylamide pharmacokinetics in humans, but the specific numeric values for T(1/2), AUC, and C(max) are not present in the provided text, only qualitative comparisons and T(max) values. |
| popPK | Matura_2022 | irrelevant | 0 | 0 | The paper is a review of CYP450 interactions and pharmacogenetics, containing no quantitative pharmacokinetic parameters (CL, V, t1/2) for echinacea. |
| PGx | Matura_2022 | not_relevant | 0 | 0 | The paper discusses general pharmacogenetic considerations for dietary supplements and cytochrome metabolism, but does not report specific PK/PD effects of gene variants on echinacea. |
| popPK | Meng_2014 | irrelevant | 0 | 0 | This is a review article discussing herb-drug interactions and does not report original quantitative pharmacokinetic parameters for echinacea. |
| popPK | Mia_2026 | irrelevant | 0 | 0 | The paper is a review of chicoric acid (a compound found in Echinacea) and does not report quantitative pharmacokinetic parameters for echinacea itself. |
| PGx | Modarai_2010 | not_relevant | 0 | 0 | The paper analyzes the chemical composition of Echinacea and its in vitro CYP3A4 inhibition, but does not report any pharmacogenomic effects (gene variants) on PK/PD parameters. |
| PGx | Modarai_2011 | not_relevant | 0 | 0 | The paper investigates the effect of Echinacea on CYP3A4 expression in vitro, not the effect of a gene variant on Echinacea's pharmacokinetics or pharmacodynamics. |
| popPK | Moltó_2011 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for darunavir (the subject drug) to assess interaction with echinacea, not for echinacea itself. |
| PGx | Mooiman_2013 | not_relevant | 0 | 0 | The paper investigates the effect of milk thistle on CYP3A4 induction and does not report any pharmacogenomic effects on the PK or PD of echinacea. |
| popPK | Mooiman_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP3A4 inhibition by echinacea, not a pharmacokinetic study reporting disposition parameters for echinacea itself. |
| PGx | Mooiman_2014 | not_relevant | 0 | 0 | The study investigates the effect of Echinacea on CYP3A4 metabolism of other drugs (midazolam, docetaxel) in vitro, not the pharmacokinetics or pharmacodynamics of Echinacea itself, and does not involve genetic variants. |
| PGx | Mrozikiewicz_2010 | not_relevant | 0 | 0 | The study investigates the effect of Echinacea on CYP450 expression in rats, not the effect of a gene variant on the PK/PD of Echinacea. |
| popPK | Pellati_2004 | irrelevant | 0 | 0 | The study is an in-vitro analysis of phenolic compounds and radical scavenging activity, not a pharmacokinetic study. |
| popPK | Pellati_2005 | irrelevant | 0 | 0 | The study is an in-vitro chemical analysis (HPLC) and antioxidant assay, not a pharmacokinetic study. |
| popPK | Penzak_2010 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of lopinavir, ritonavir, midazolam, and fexofenadine to assess drug interactions, not the pharmacokinetic parameters of echinacea itself. |
| popPK | Piscitelli_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of fexofenadine, with echinacea serving only as a co-administered agent to test for drug-drug interactions, and no PK parameters for echinacea are reported. |
| popPK | Riemma_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of echinacea for cervical lesions and does not report any pharmacokinetic parameters. |
| popPK | Sahu_2026 | irrelevant | 1 | 0 | The paper is a review of chicoric acid (a specific compound) rather than a primary pharmacokinetic study of echinacea, and it lacks specific quantitative disposition parameters (CL, V, ka) for the drug itself. |
| popPK | Saifulazmi_2022 | irrelevant | 0 | 0 | The paper is a review of antiviral mechanisms and in vitro activity (IC50/MIC) of medicinal plants, containing no pharmacokinetic parameters (CL, V, ka, etc.) for echinacea. |
| PGx | Schrøder-Aasen_2012 | not_relevant | 0 | 0 | The study investigates in vitro CYP3A4 inhibition by herbal constituents and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Schumacher_1991 | irrelevant | 0 | 0 | The study investigates immunological effects (carbon clearance test) in mice, not pharmacokinetic disposition parameters. |
| popPK | Segneanu_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived nanocarriers and does not report specific pharmacokinetic parameters for echinacea. |
| popPK | Shanaida_2026 | irrelevant | 0 | 0 | The paper is a review of herb-drug interactions focusing on CYP450 modulation, and echinacea is discussed only as a modulator of other drugs' metabolism, not as the subject of a pharmacokinetic study with disposition parameters. |
| PGx | Shanaida_2026 | not_relevant | 0 | 0 | The paper discusses herb-drug interactions via CYP450 modulation, not pharmacogenomic effects of gene variants on echinacea PK/PD. |
| popPK | Sheokand_2025 | irrelevant | 0 | 0 | The paper is a mechanistic review of echinacoside's anticancer potential and does not report quantitative pharmacokinetic parameters for echinacea. |
| popPK | Shord_2009 | irrelevant | 1 | 0 | This is a review article summarizing drug-botanical interactions without providing original quantitative pharmacokinetic parameter values for echinacea. |
| popPK | Sumer_2023 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of Echinacea formulations for respiratory infections and does not report any pharmacokinetic parameters. |
| popPK | Toselli_2009 | irrelevant | 0 | 0 | The paper is a review discussing metabolism and drug interactions without reporting original quantitative pharmacokinetic parameters for echinacea. |
| PGx | Toselli_2010 | not_relevant | 0 | 0 | The study characterizes the metabolic pathways of echinacea by various CYP enzymes but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Tsai_2012 | irrelevant | 0 | 0 | This is a systematic review of drug interactions and contraindications, not a pharmacokinetic study reporting quantitative disposition parameters for echinacea. |
| PGx | Unger_2010 | not_relevant | 0 | 0 | The paper discusses general herb-drug interactions and mentions echinacea only to state that observed changes in drug bioavailability are clinically not relevant, without reporting any pharmacogenomic effects (gene variants) on echinacea's PK or PD. |
| popPK | Vimalanathan_2022 | irrelevant | 0 | 0 | The study investigates the in vitro antiviral activity and molecular docking of Echinacea against SARS-CoV-2, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Wagner_1984 | irrelevant | 0 | 0 | The paper describes immunostimulant activity and polysaccharide isolation, containing no pharmacokinetic parameters or disposition data. |
| popPK | Wagner_1985 | irrelevant | 0 | 0 | The paper describes the immunostimulating activity of polysaccharides from Echinacea and other plants, containing no pharmacokinetic data or disposition parameters. |
| popPK | Wagner_1991 | irrelevant | 0 | 0 | The study focuses on immunologic effects (phagocytosis) and does not report pharmacokinetic parameters for echinacea. |
| popPK | Wagner_2002 | irrelevant | 0 | 0 | The study investigates immunological effects (phagocytosis, carbon clearance) rather than pharmacokinetic disposition parameters (CL, V, ka) for echinacea. |
| PGx | Wanwimolruk_2014 | not_relevant | 0 | 0 | The paper is a review of CYP-mediated drug interactions and does not report any pharmacogenomic effects (gene variants) on the PK or PD of echinacea. |
| popPK | Woelkart_2005 | relevant | 9 | 2 | The study reports pharmacokinetics of echinacea constituents (alkamides) in humans, but the evidence only provides Cmax and Tmax, lacking standard disposition parameters like clearance, volume, or half-life. |
| popPK | Woelkart_2006 | relevant | 8 | 4 | The study reports pharmacokinetic parameters (Cmax, Tmax) for echinacea alkamides in humans, but lacks full disposition parameters like clearance or volume. |
| PGx | Yale_2005 | not_relevant | 0 | 0 | The paper investigates the in vitro CYP inhibition potential of Echinacea purpurea extracts but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Yuandani_2021 | irrelevant | 0 | 0 | The paper is a review of Curcuma species (turmeric/ginger family) and does not study echinacea or report any pharmacokinetic parameters for it. |
| PGx | Zadoyan_2012 | not_relevant | 0 | 0 | The paper is a review of herbal drug effects on CYP enzymes and does not report pharmacogenomic effects (gene variants) on echinacea PK/PD. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of oseltamivir and its interaction with Radix Scutellariae, not echinacea. |
| popPK | Šutovská_2015 | irrelevant | 0 | 0 | The study focuses on pharmacodynamics (bronchodilatory and anti-inflammatory effects) in guinea pigs and does not report any pharmacokinetic parameters such as clearance, volume, or half-life. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bechinacea%5D&amp;body=Drug%3A%20echinacea%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_echinacea%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
