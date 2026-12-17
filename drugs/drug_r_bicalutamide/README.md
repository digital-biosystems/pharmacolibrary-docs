<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;(R)-Bicalutamide&quot;}]"></div>

# (R)-Bicalutamide

- **generic name:** (R)-Bicalutamide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02932](https://go.drugbank.com/drugs/DB02932) · **PubChem:** [CID 56069](https://pubchem.ncbi.nlm.nih.gov/compound/56069)
- **molar mass:** 430.373 g/mol (C18H14F4N2O4S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Bicalutamide">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| bicalutamide | metabolite | 430.373 | — | the paper | — | Ozaksun_2025 |
| r_bicalutamide | metabolite | 430.373 | C18H14F4N2O4S | DrugBank | [56069](https://pubchem.ncbi.nlm.nih.gov/compound/56069) | Ozaksun_2025 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Ozaksun_2025_reference](drugs/drug_r_bicalutamide/RBicalutamide_Ozaksun2025_reference.md) | — | 1-compartment (no model) | 5 | Ozaksun NT et al., Developing In Vitro-In Vivo Correlation…, Pharmaceutics (2025) | [10.3390/pharmaceutics17091126](https://doi.org/10.3390/pharmaceutics17091126) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Colabufo_2008_antiproliferative_effect](drugs/drug_r_bicalutamide/pd_Colabufo_2008_antiproliferative_effect.md) | antiproliferative effect ← bicalutamide · direct sigmoid Emax (Hill) effect | — | Colabufo NA et al., Bicalutamide failure in prostate cancer…, European journal of pharmac… (2008) | [10.1016/j.ejphar.2008.10.038](https://doi.org/10.1016/j.ejphar.2008.10.038) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 09:29 | 8:57 | 0/1/0 | 1/0/0 | 0/0/0 | 367,634/27,732 | einfracz / qwen4.0-35b | 9 | 5/4 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 112 matched, 72 returned
- **screened:** 8  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kim_2015.pdf` | Kim KA et al., Effects of the ABCG2 and ABCB1 drug tra…, Clinica chimica acta; inter… (2015) | popPK | 7 | [10.1016/j.cca.2014.08.006](https://doi.org/10.1016/j.cca.2014.08.006) | [25124867](https://pubmed.ncbi.nlm.nih.gov/25124867) | The study reports PK of bicalutamide in humans, but no numeric parameter values (CL, V, Cmax, AUC, etc.) are present in the provided evidence — they are likely in tables/figures not included. |
| `Cockshott_1997.pdf` | Cockshott ID et al., The effect of food on the pharmacokinet…, Biopharmaceutics & drug dis… (1997) | popPK | 5 | [10.1002/(sici)1099-081x(199708)18:6&lt;499::aid-bdd37&gt;3.0.co;2-j](https://doi.org/10.1002/(sici)1099-081x(199708)18:6<499::aid-bdd37>3.0.co;2-j) | [9312310](https://pubmed.ncbi.nlm.nih.gov/9312310) | Reports PK parameters (Cmax, tmax, t1/2, AUC) for bicalutamide enantiomers in humans, but no CL, V, or Q values are provided; only descriptive PK metrics are given. |
| `Singh_2009.pdf` | Singh AK et al., High performance liquid chromatography…, Talanta (2009) | popPK | 5 | [10.1016/j.talanta.2009.01.058](https://doi.org/10.1016/j.talanta.2009.01.058) | [19362193](https://pubmed.ncbi.nlm.nih.gov/19362193) | The study reports PK parameters (tmax, Cmax, AUC) for bicalutamide in rats, but the actual numeric values are not present in the provided evidence — only qualitative comparisons are mentioned. |
| `Tyrrell_2006.pdf` | Tyrrell CJ et al., Tolerability, efficacy and pharmacokine…, BJU international (2006) | popPK | 5 | [10.1111/j.1464-410X.2006.06275.x](https://doi.org/10.1111/j.1464-410X.2006.06275.x) | [16771791](https://pubmed.ncbi.nlm.nih.gov/16771791) | The paper reports PK of bicalutamide in patients, but no quantitative PK parameter values (CL, V, t½, AUC) are present in the provided evidence — they appear to be in figures or tables not included here. |

<sub>queue written 2026-12-17 09:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Blackledge_1996 | irrelevant | 2 | 0 | This is a clinical efficacy/tolerability review of high-dose bicalutamide for prostate cancer; it mentions "nonlinearity of plasma concentrations" but provides no quantitative PK parameter values (CL, V, etc.). |
| popPK | Boccardo_2005 | irrelevant | 2 | 1 | This is a clinical drug-interaction study reporting trough plasma concentrations only; no quantitative PK parameters (CL, V, Q, ka, half-life, or compartmental model) for bicalutamide are reported in the evidence. |
| popPK | Bohr_2019 | irrelevant | 2 | 2 | Bicalutamide is used as an efflux inhibitor/permeation enhancer for docetaxel; only bioavailability (Fa%) and Cmax are reported for BIC, with no quantitative disposition parameters (CL, V, Q, ka, half-life) or compartmental/POP-PK model, and Table 1 values are not included in the evidence. |
| popPK | Cantarini_2006 | irrelevant | 3 | 1 | The paper reports bioavailability parameters (Cmax, AUC) for bicalutamide formulations but no quantitative PK disposition parameters (CL, V, Q, ka, half-life) or compartmental/population-PK model; only abstract text is available with no numeric values. |
| popPK | Chen_2005 | irrelevant | 0 | 0 | This paper studies DHEA's effects on androgen and estrogen receptors; bicalutamide is only mentioned as a comparator for AR antagonism, with no pharmacokinetic parameters reported. |
| popPK | Clegg_2012 | irrelevant | 1 | 0 | The paper focuses on ARN-509 (enzalutamide), a different drug; bicalutamide is only mentioned as a comparator, and no quantitative PK parameters for bicalutamide are reported. |
| popPK | Cockshott_1997 | relevant | 5 | 3 | Reports PK parameters (Cmax, tmax, t1/2, AUC) for bicalutamide enantiomers in humans, but no CL, V, or Q values are provided; only descriptive PK metrics are given. |
| popPK | Cockshott_2004 | irrelevant | 3 | 1 | This is a narrative review of bicalutamide clinical pharmacokinetics with no quantitative PK parameter values (CL, V, Q, ka) reported; only qualitative statements about half-life and accumulation. |
| popPK | Colabufo_2008 | irrelevant | 0 | 0 | This is an in vitro mechanistic study on drug resistance/efflux transporters in prostate cancer cell lines, not a pharmacokinetic study reporting disposition parameters for bicalutamide. |
| popPK | Denis_1996 | irrelevant | 3 | 2 | This is a narrative review/summary of bicalutamide PK with only qualitative descriptions (half-life ~1 week, linear PK, steady-state ±9 µg/mL); no formal compartmental or population-PK parameter values (CL, V, Q, ka) are reported. |
| popPK | Dittakavi_2017 | irrelevant | 0 | 0 | Bicalutamide is used only as an internal standard for quantifying darolutamide and its metabolite; no PK parameters for bicalutamide are reported. |
| popPK | Dole_1997 | irrelevant | 1 | 0 | This is a narrative review of nilutamide with bicalutamide only as a comparator; no quantitative PK parameters for r_bicalutamide are reported. |
| popPK | Giorgetti_2015 | irrelevant | 0 | 0 | This is a mechanistic/in-vitro study on protein degradation and autophagy, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Jamróz_2020 | irrelevant | 0 | 0 | This is a pharmaceutical formulation/dissolution study of 3D-printed tablets, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Kaisary_1996 | irrelevant | 1 | 0 | Bicalutamide is the perpetrator drug; the PK parameters reported are for antipyrine (a probe substrate), not for bicalutamide itself. |
| popPK | Kawata_2011 | irrelevant | 1 | 0 | Bicalutamide is used only as a comparator drug; the study focuses on novel CH compounds, and no quantitative PK parameters for bicalutamide are reported. |
| popPK | Kim_2015 | relevant | 7 | 2 | The study reports PK of bicalutamide in humans, but no numeric parameter values (CL, V, Cmax, AUC, etc.) are present in the provided evidence — they are likely in tables/figures not included. |
| popPK | Kim_2017 | irrelevant | 1 | 0 | This is a bioanalytical method development/validation paper for LC-MS/MS quantitation; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for bicalutamide. |
| popPK | Lu_2012 | relevant | 4 | 2 | This is a bioequivalence/PK study of bicalutamide in humans, but the evidence only mentions PK parameters (AUC, Cmax, tmax, t1/2) without reporting actual numeric values; no population-PK model parameters (CL, V, Q) are provided. |
| popPK | Ma_2003 | irrelevant | 0 | 0 | This is an in vitro cell-based assay studying UV filters and antiandrogenic activity; bicalutamide is merely mentioned as a known nonsteroidal antiandrogen with no pharmacokinetic parameters reported. |
| popPK | Mahler_1998 | irrelevant | 1 | 0 | This is a narrative review of antiandrogens with no quantitative PK parameter values for bicalutamide reported in the evidence. |
| popPK | Meulenbeld_2013 | irrelevant | 1 | 0 | Bicalutamide is only a co-administered agent; the PK study focuses on ridaforolimus, and no quantitative PK parameters for bicalutamide are reported in the evidence. |
| popPK | Myint_2020 | irrelevant | 0 | 0 | This is a systematic review/meta-analysis on fall and fracture risk with androgen receptor inhibitors; bicalutamide is only mentioned as a possible comparator in the control group, and no pharmacokinetic parameters are reported. |
| popPK | Nejishima_2013 | irrelevant | 1 | 0 | The study focuses on a novel compound S-40542; bicalutamide is only a comparator drug and no quantitative PK parameter values for bicalutamide are reported in the evidence. |
| popPK | Ozers_2007 | irrelevant | 0 | 0 | This is an in vitro molecular biology study of androgen receptor peptide interactions; bicalutamide is merely one of many ligands tested in a binding assay, with no pharmacokinetic parameters reported. |
| popPK | P_2015 | irrelevant | 4 | 1 | The paper describes a bioanalytical method development for bicalutamide on DBS with a PK study in mice, but no quantitative PK parameters (CL, V, t1/2, AUC) are reported in the provided evidence. |
| popPK | Rathkopf_2011 | irrelevant | 0 | 0 | The study is about BMS-641988, a different antiandrogen; bicalutamide is only mentioned as a comparator for potency, with no PK data for bicalutamide itself. |
| popPK | Rathkopf_2013 | irrelevant | 0 | 0 | This paper studies ARN-509 (apalutamide), a different antiandrogen; bicalutamide is only mentioned as a comparator in background context, and no PK parameters for bicalutamide are reported. |
| popPK | Reiter_2010 | irrelevant | 3 | 1 | The study mentions pharmacokinetics (steady-state trough concentrations attained by Day 21) but no quantitative PK parameters (CL, V, half-life, etc.) are reported in the provided evidence. |
| popPK | Sfanos_2018 | irrelevant | 0 | 0 | This is a microbiome composition study, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported for bicalutamide or any drug. |
| popPK | Singh_2009 | relevant | 5 | 2 | The study reports PK parameters (tmax, Cmax, AUC) for bicalutamide in rats, but the actual numeric values are not present in the provided evidence — only qualitative comparisons are mentioned. |
| popPK | Soloway_1995 | irrelevant | 2 | 1 | This is a clinical efficacy/safety trial reporting only mean steady-state plasma concentration (8,528 ± 2,928 ng/ml), with no quantitative PK parameters (CL, V, t½, etc.) reported. |
| popPK | Soloway_1996 | irrelevant | 3 | 1 | The study reports only a mean steady-state plasma concentration (8528 ng/mL) without any quantitative PK parameters such as clearance, volume of distribution, half-life, or compartmental model. |
| popPK | Song_2014 | irrelevant | 0 | 0 | Bicalutamide is used only as an internal standard for quantifying enzalutamide; no PK parameters for bicalutamide are reported. |
| popPK | Tsoi_2025 | irrelevant | 0 | 0 | Bicalutamide is used only as an AR-inhibiting tool compound in cell/vivo experiments to reverse doxorubicin resistance; no pharmacokinetic or disposition parameters are reported. |
| popPK | Tyrrell_2006 | relevant | 5 | 1 | The paper reports PK of bicalutamide in patients, but no quantitative PK parameter values (CL, V, t½, AUC) are present in the provided evidence — they appear to be in figures or tables not included here. |
| popPK | Wang_1998 | irrelevant | 0 | 0 | This is an in vitro receptor binding/transactivation study of estramustine phosphate metabolites; bicalutamide is only a comparator antiandrogen with no pharmacokinetic parameters reported. |
| popPK | Xie_2007 | irrelevant | 0 | 0 | This is a molecular biology/cell signaling study about VIP and androgen receptor pathways in prostate cancer cells; bicalutamide is used only as an AR antagonist tool, with no pharmacokinetic parameters reported. |
| popPK | Yuan_2026 | irrelevant | 1 | 0 | This is a narrative review of AR inhibitors with no original quantitative PK parameters (CL, V, etc.) for bicalutamide reported in the evidence. |
| popPK | Zhou_2015 | irrelevant | 0 | 0 | Bicalutamide is used only as an internal standard for quantifying copen; no PK parameters for bicalutamide are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Br_bicalutamide%5D&amp;body=Drug%3A%20r_bicalutamide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_r_bicalutamide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-17 09:27 UTC</sub>
