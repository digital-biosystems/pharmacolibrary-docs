<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Endostatin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Endostatin_Wang2021_7_5_mg_m2&quot;,&quot;label&quot;:&quot;Wang_2021_7_5_mg_m2&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Endostatin

- **generic name:** Endostatin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06423](https://go.drugbank.com/drugs/DB06423) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Endostatin">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| endostatin | parent | 178.191 | C9H10N2O2 | PubChem | [187888](https://pubchem.ncbi.nlm.nih.gov/compound/187888) | Song_2005, Wang_2021 |

## Start here

> **Wang_2021_7_5_mg_m2** — <span class="pk-badge pk-badge--neutral">Not simulated</span> patients with advanced solid tumors. [Run it in the simulator](drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2.md?tab=Simulation) · [record](drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Wang_2021_7_5_mg_m2](drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2.md) | ▶ model + simulator | 1-compartment, IV | 9 | Wang X et al., Tolerance and Pharmacokinetics of Recom…, Technology in cancer resear… (2021) | [10.1177/15330338211064434](https://doi.org/10.1177/15330338211064434) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ 10_mg_m2](drugs/drug_endostatin/Endostatin_Wang2021_10_mg_m2.md) | — | 1-compartment (no model) | 6 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ 5_mg_m2](drugs/drug_endostatin/Endostatin_Wang2021_5_mg_m2.md) | — | 1-compartment (no model) | 6 |  |  |
| <span class="pk-rf" hidden data-species="monkey" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Song_2005_reference](drugs/drug_endostatin/Endostatin_Song2005_reference.md) | — | 1-compartment (no model) | 3 | Song HF et al., Pharmacokinetics of His-tag recombinant…, Acta pharmacologica Sinica (2005) | [10.1111/j.1745-7254.2005.00009.x](https://doi.org/10.1111/j.1745-7254.2005.00009.x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 14:06 | 9:36 | 2/2/0 | 0/0/0 | 0/0/0 | 185,253/30,665 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 62 matched, 52 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 4  ·  extracted 1  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_8 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Guo_2019.pdf` | Guo L et al., Pharmacokinetics of PEGylated recombina…, Life sciences (2019) | popPK | 10 | [10.1016/j.lfs.2019.116967](https://doi.org/10.1016/j.lfs.2019.116967) | [31626794](https://pubmed.ncbi.nlm.nih.gov/31626794) | The study reports quantitative PK parameters (CLsys, T1/2, AUC) for PEGylated endostatin in rhesus monkeys with values present in the text. |
| `Li_2015.pdf` | Li ZG et al., Pharmacokinetics of PEGylated recombina…, Acta pharmacologica Sinica (2015) | popPK | 10 | [10.1038/aps.2015.16](https://doi.org/10.1038/aps.2015.16) | [26027657](https://pubmed.ncbi.nlm.nih.gov/26027657) | The study provides explicit quantitative pharmacokinetic parameters (Cl, Vss, t1/2) for endostatin (M2ES) in rats within the text. |
| `Song_2005.pdf` | Song HF et al., Pharmacokinetics of His-tag recombinant…, Acta pharmacologica Sinica (2005) | popPK | 10 | [10.1111/j.1745-7254.2005.00009.x](https://doi.org/10.1111/j.1745-7254.2005.00009.x) | [15659125](https://pubmed.ncbi.nlm.nih.gov/15659125) | The paper reports quantitative pharmacokinetic parameters (half-life, AUC, bioavailability, accumulation factor) for endostatin in Rhesus monkeys, with numeric values provided in the abstract. |
| `Eder_2002.pdf` | Eder JP et al., Phase I clinical trial of recombinant h…, Journal of clinical oncolog… (2002) | popPK | 9 | [10.1200/JCO.2002.02.082](https://doi.org/10.1200/JCO.2002.02.082) | [12228197](https://pubmed.ncbi.nlm.nih.gov/12228197) | The paper is a Phase I clinical trial reporting the pharmacokinetics of endostatin, but the evidence provided contains no quantitative parameters (e.g., clearance, volume, half-life) or specific values, only qualitative statements about dose proportionality and relative exposure. |
| `Thomas_2003.pdf` | Thomas JP et al., Phase I pharmacokinetic and pharmacodyn…, Journal of clinical oncolog… (2003) | popPK | 9 | [10.1200/JCO.2003.12.120](https://doi.org/10.1200/JCO.2003.12.120) | [12525513](https://pubmed.ncbi.nlm.nih.gov/12525513) | The paper reports a Phase I PK study of endostatin, but specific numeric parameters (CL, V, t1/2) are not present in the provided evidence text. |
| `Herbst_2002.pdf` | Herbst RS et al., Phase I study of recombinant human endo…, Journal of clinical oncolog… (2002) | popPK | 8 | [10.1200/JCO.2002.11.061](https://doi.org/10.1200/JCO.2002.11.061) | [12228199](https://pubmed.ncbi.nlm.nih.gov/12228199) | The study reports a compartmental model and mean half-life (10.7 h) for endostatin, but specific clearance, volume, or ka values are likely in figures or tables not fully detailed in the text evidence. |
| `Hu_2008.pdf` | Hu B et al., Bioactivity, pharmacokinetics, and immu…, Acta pharmacologica Sinica (2008) | popPK | 8 | [10.1111/j.1745-7254.2008.00865.x](https://doi.org/10.1111/j.1745-7254.2008.00865.x) | [18954531](https://pubmed.ncbi.nlm.nih.gov/18954531) | The study reports population pharmacokinetic parameters for endostatin in humans and monkeys, but specific numeric values like clearance, volume, or half-life are not provided in the extracted text. |
| `Hansma_2005.pdf` | Hansma AH et al., Recombinant human endostatin administer…, Annals of oncology : offici… (2005) | popPK | 7 | [10.1093/annonc/mdi318](https://doi.org/10.1093/annonc/mdi318) | [16012180](https://pubmed.ncbi.nlm.nih.gov/16012180) | The study reports PK profiles for endostatin in humans, but the provided text only contains qualitative descriptions of linearity and ranges of concentrations, lacking specific numeric values for clearance, volume, or half-life. |

<sub>queue written 2026-12-12 14:01 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Anakha_2023 | not_relevant | 0 | 0 | The paper is a review of endostatin's therapeutic status and PK strategies, but it does not report any association between human genetic variants (pharmacogenomics) and pharmacokinetic or pharmacodynamic parameters. |
| popPK | Anakha_2026 | irrelevant | 0 | 0 | The study focuses on in vitro biological activity (cell proliferation) and in vivo efficacy (CAM assay) of a fused endostatin protein, but does not report any quantitative pharmacokinetic parameters (such as clearance or volume) for endostatin. |
| popPK | Bang_2016 | irrelevant | 0 | 0 | Endostatin is measured as a biomarker for endothelial dysfunction in a clinical stroke study, not as the subject of a pharmacokinetic analysis. |
| PGx | Cao_2012 | not_relevant | 0 | 0 | The paper investigates the angiogenic properties of cancer stem cells and the inhibitory effect of endostatin on cell migration, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Eder_2002 | relevant | 9 | 2 | The paper is a Phase I clinical trial reporting the pharmacokinetics of endostatin, but the evidence provided contains no quantitative parameters (e.g., clearance, volume, half-life) or specific values, only qualitative statements about dose proportionality and relative exposure. |
| PGx | Eng_2012 | not_relevant | 1 | 0 | The paper reports associations with clinical outcomes (survival/response) for anti-VEGF therapies broadly, not specific PK/PD parameter changes for endostatin. |
| popPK | Futrakul_2017 | irrelevant | 0 | 0 | The paper discusses endostatin as a biomarker for diabetic kidney disease but contains no pharmacokinetic data or disposition parameters. |
| popPK | Gao_2023 | irrelevant | 0 | 0 | Endostatin is mentioned only as a biomarker/anti-angiogenic factor measured for expression levels, not as a pharmacokinetic subject with disposition parameters. |
| popPK | Guo_2014 | irrelevant | 2 | 0 | The study evaluates M2ES (a PEGylated fusion protein/variant) rather than native endostatin, and no specific numeric PK parameter values (CL, V, t1/2) are provided in the evidence text. |
| popPK | Hansma_2005 | relevant | 7 | 3 | The study reports PK profiles for endostatin in humans, but the provided text only contains qualitative descriptions of linearity and ranges of concentrations, lacking specific numeric values for clearance, volume, or half-life. |
| popPK | Herbst_2002 | relevant | 8 | 4 | The study reports a compartmental model and mean half-life (10.7 h) for endostatin, but specific clearance, volume, or ka values are likely in figures or tables not fully detailed in the text evidence. |
| popPK | Hu_2008 | relevant | 8 | 2 | The study reports population pharmacokinetic parameters for endostatin in humans and monkeys, but specific numeric values like clearance, volume, or half-life are not provided in the extracted text. |
| PGx | Katoh_2006 | not_relevant | 0 | 0 | The paper discusses the integromics and gene location of Angiopoietin family members (specifically ANGPTL7) and lists Endostatin as an anti-angiogenic factor, but it does not report any pharmacogenomic effects (gene variant impacting PK/PD) of Endostatin itself. |
| popPK | Kivinen_2016 | irrelevant | 0 | 0 | The study is a histological/pathological examination of retinal pigment epithelium degeneration in collagen XVIII knockout mice, not a pharmacokinetic study of endostatin. |
| popPK | Lan_2010 | irrelevant | 0 | 0 | The paper is an in vivo gene therapy efficacy study using an endostatin gene construct, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for endostatin. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study is a mechanistic anti-tumor efficacy study in mice reporting tumor growth and survival data, not a pharmacokinetic study, and contains no quantitative PK parameters for endostatin. |
| popPK | Liu_2012 | irrelevant | 1 | 0 | The study focuses on a PEGylated derivative (mPEG-SC20k-HM-3) and an RGD-modified polypeptide, not native endostatin, and provides no specific quantitative PK parameter values (CL, V, etc.) in the text. |
| PGx | Lorico_2008 | not_relevant | 0 | 0 | The paper describes the use of neural stem cells for gene therapy to deliver endostatin, but does not report pharmacogenomic effects (gene variants) on the pharmacokinetics or pharmacodynamics of endostatin as a drug. |
| popPK | Miao_2017 | irrelevant | 2 | 0 | The study focuses on PET imaging and biodistribution of a radiolabeled endostatin probe rather than reporting quantitative compartmental pharmacokinetic parameters (CL, V, etc.). |
| popPK | Mullani_2000 | irrelevant | 0 | 0 | The study investigates tumor blood flow using FDG and O-15 water as perfusion tracers, not the pharmacokinetic disposition parameters (CL, V, etc.) of endostatin. |
| popPK | Niu_2022 | irrelevant | 2 | 3 | The study reports in-vitro metabolic stability (half-life in liver/kidney/blood matrices) and metabolite identification for PEP06 (an endostatin fusion peptide), not in-vivo quantitative disposition parameters (CL, V) for the drug endostatin itself. |
| popPK | Pradilla_2005 | irrelevant | 1 | 0 | The study focuses on the anti-angiogenic efficacy and release kinetics of a synthetic fragment in a rat glioma model, with no report of quantitative population PK parameters (CL, V, etc.) for endostatin. |
| popPK | Régulier_2001 | irrelevant | 0 | 0 | The paper focuses on gene therapy efficacy and biological activity of adenoviral vectors in animal models, providing no pharmacokinetic parameters for endostatin. |
| PGx | Schlötzer-Schrehardt_2007 | not_relevant | 0 | 0 | The paper characterizes the distribution of endostatin in the eye's basement membrane and does not investigate pharmacokinetics, pharmacodynamics, or genetic effects. |
| popPK | Shichiri_2009 | irrelevant | 0 | 0 | The paper is about rifampicin's anti-angiogenic effects and only mentions endostatin as a comparative agent, without providing any pharmacokinetic parameters for endostatin. |
| popPK | Stempak_2006 | irrelevant | 0 | 0 | Endostatin is mentioned only as an antiangiogenic biomarker, not as the subject drug for pharmacokinetic modeling. |
| popPK | Sun_2018 | irrelevant | 3 | 0 | The study mentions a pharmacokinetic study in mice and reports a longer half-life and increased AUC for the modified derivative (PSH-ES) compared to native endostatin, but the specific numeric quantitative values for clearance, volume, or exact half-life are not provided in the text. |
| popPK | Tee_2004 | irrelevant | 0 | 0 | This is a mathematical simulation study of angiogenesis that uses assumed clearance rates to model drug delivery, but does not report empirical population pharmacokinetic parameters for endostatin. |
| popPK | Thomas_2003 | relevant | 9 | 0 | The paper reports a Phase I PK study of endostatin, but specific numeric parameters (CL, V, t1/2) are not present in the provided evidence text. |
| popPK | Tsimberidou_2008 | irrelevant | 0 | 0 | The paper is a prognostic study measuring baseline cytokine levels (including endostatin) in AML patients to correlate with clinical outcomes, not a pharmacokinetic study of endostatin as a drug. |
| popPK | Veillard_2011 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on enzyme cleavage of endostatin and does not report population pharmacokinetic parameters. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | The study focuses on in vitro biophysical properties and cellular mechanisms of PEGylated endostatin variants, with no in vivo pharmacokinetic parameters (CL, V, t1/2) reported. |
| PGx | Wang_2016 | not_relevant | 0 | 0 | The paper compares biophysical properties and bioactivities of endostatin variants (PEGylated vs non-PEGylated analogs) but does not report on pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Xia_2023 | irrelevant | 0 | 0 | The paper describes a nanocarrier delivery system (Endo-CMC@hydrogel) and therapeutic efficacy (radiotherapy enhancement) without reporting specific quantitative pharmacokinetic parameters (CL, V, ka) for endostatin. |
| popPK | Xu_2008 | irrelevant | 0 | 0 | The paper describes the antitumor activity and mechanism of an endostatin-derived synthetic peptide (ES-2) and its RGD-modified variant, but it does not report quantitative pharmacokinetic parameters (such as clearance, volume, or half-life) for endostatin itself. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The study focuses on a qualitative "functional view" and molecular imaging of a controlled-release formulation in a mouse model, without reporting quantitative PK parameter values such as clearance or volume of distribution. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bendostatin%5D&amp;body=Drug%3A%20endostatin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_endostatin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 14:01 UTC</sub>
