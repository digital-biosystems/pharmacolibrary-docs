<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Echinacea purpurea&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;EchinaceaPurpurea_Wang2022_reference&quot;,&quot;label&quot;:&quot;Wang_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_echinacea_purpurea/EchinaceaPurpurea_Wang2022_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Echinacea purpurea

- **generic name:** Echinacea purpurea
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14239](https://go.drugbank.com/drugs/DB14239) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Echinacea_purpurea">Wikipedia</a></small></p>

## Start here

> **Wang_2022_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> review reference. [Run it in the simulator](drugs/drug_echinacea_purpurea/EchinaceaPurpurea_Wang2022_reference.md?tab=Simulation) · [record](drugs/drug_echinacea_purpurea/EchinaceaPurpurea_Wang2022_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Wang_2022_reference](drugs/drug_echinacea_purpurea/EchinaceaPurpurea_Wang2022_reference.md) | ▶ model + simulator | 1-compartment, oral | 2 | Wang GN et al., The intestinal absorption mechanism of…, Heliyon (2022) | [10.1016/j.heliyon.2022.e09955](https://doi.org/10.1016/j.heliyon.2022.e09955) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Guiotto_2008_reference](drugs/drug_echinacea_purpurea/EchinaceaPurpurea_Guiotto2008_reference.md) | — | 1-compartment (no model) | 1 | Guiotto P et al., Pharmacokinetics and immunomodulatory e…, Phytomedicine : internation… (2008) | [10.1016/j.phymed.2008.05.003](https://doi.org/10.1016/j.phymed.2008.05.003) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 14:13 | 7:00 | 1/1/0 | 0/0/0 | 0/0/0 | 209,922/24,322 | einfracz / qwen3.8-27b | 5 | 3/2 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 43 matched, 43 returned
- **screened:** 9  ·  **relevant:** 6
- **records:** 2  ·  extracted 1  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ardjomand-Woelkart_2011.pdf` | Ardjomand-Woelkart K et al., Absolute/relative bioavailability and m…, Planta medica (2011) | popPK | 9 | [10.1055/s-0030-1271120](https://doi.org/10.1055/s-0030-1271120) | [21604240](https://pubmed.ncbi.nlm.nih.gov/21604240) | The study reports quantitative pharmacokinetic parameters (AUC, bioavailability, half-life) for the main bioactive constituents of Echinacea purpurea (tetraenes) in rats. |
| `Gan_2016.pdf` | Gan C et al., Simultaneous determination and pharmaco…, Journal of separation scien… (2016) | popPK | 9 | [10.1002/jssc.201600051](https://doi.org/10.1002/jssc.201600051) | [26924074](https://pubmed.ncbi.nlm.nih.gov/26924074) | The paper reports a pharmacokinetic study of Echinacea purpurea components in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |
| `Jeong_2024.pdf` | Jeong JS et al., Oral toxicity and genotoxicity assessme…, Toxicological research (2024) | popPK | 9 | [10.1007/s43188-024-00238-z](https://doi.org/10.1007/s43188-024-00238-z) | [39678074](https://pubmed.ncbi.nlm.nih.gov/39678074) | The study reports the pharmacokinetic profile of chicoric acid (a major active ingredient of E. purpurea) in rats, but the specific quantitative PK parameters (CL, V, t1/2) are not present in the provided abstract evidence. |
| `Guiotto_2008.pdf` | Guiotto P et al., Pharmacokinetics and immunomodulatory e…, Phytomedicine : internation… (2008) | popPK | 8 | [10.1016/j.phymed.2008.05.003](https://doi.org/10.1016/j.phymed.2008.05.003) | [18583121](https://pubmed.ncbi.nlm.nih.gov/18583121) | The paper reports human PK for E. purpurea alkamides including a population compartmental model with rapid absorption, and some values (Cmax, Tmax) appear in text, but CL/V/Q/ka estimates are likely in the missing model details. |
| `Woelkart_2008.pdf` | Woelkart K et al., Pharmacokinetics of the main alkamides…, Planta medica (2008) | popPK | 7 | [10.1055/s-2008-1034284](https://doi.org/10.1055/s-2008-1034284) | [18240099](https://pubmed.ncbi.nlm.nih.gov/18240099) | The study reports quantitative plasma concentration data (Cmax, AUC) for echinacea purpurea components in humans, providing basis for PK parameter derivation. |
| `Wang_2016.pdf` | Wang Y et al., Pharmacokinetics, tissue distribution,…, Journal of chromatography.… (2016) | popPK | 6 | [10.1016/j.jchromb.2016.07.045](https://doi.org/10.1016/j.jchromb.2016.07.045) | [27479684](https://pubmed.ncbi.nlm.nih.gov/27479684) | Study reports quantitative PK parameters (t1/2, MRT, AUC) for chicoric acid, a major constituent of Echinacea purpurea, in rats. |
| `Matthias_2005.pdf` | Matthias A et al., Echinacea alkamide disposition and phar…, Life sciences (2005) | popPK | 5 | [10.1016/j.lfs.2005.04.009](https://doi.org/10.1016/j.lfs.2005.04.009) | [15919096](https://pubmed.ncbi.nlm.nih.gov/15919096) | The paper reports PK parameters (Tmax, Cmax) for alkamides from a mixture of Echinacea angustifolia and Echinacea purpurea, but specific numeric values for clearance (CL) or volume (V) are not present in the text provided. |

<sub>queue written 2026-12-12 14:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmed_2026 | irrelevant | 0 | 0 | The study reports gene expression (qPCR) and histology, not quantitative pharmacokinetic parameters (CL, V, ka, t1/2) for echinacea purpurea. |
| popPK | Awortwe_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of gene expression induction (CYP/MDR1) via PXR activation in HepG2 cells, not a pharmacokinetic study reporting disposition parameters for echinacea_purpurea. |
| popPK | Awortwe_2019 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of herb-drug interactions, where echinacea purpurea acts as an interacting agent affecting midazolam (the probe drug), rather than reporting the quantitative pharmacokinetic parameters of echinacea purpurea itself. |
| popPK | Bauer_1988 | irrelevant | 0 | 0 | The study investigates immunological activity (phagocytosis) and HPLC composition, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | De_2019 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of echinacea in reducing relapse rates of genital condylomatosis and does not report any pharmacokinetic parameters. |
| popPK | Gan_2016 | relevant | 9 | 0 | The paper reports a pharmacokinetic study of Echinacea purpurea components in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |
| popPK | Goey_2013 | irrelevant | 1 | 0 | The study measures the pharmacokinetics of the co-administered probe drug docetaxel, not the quantitative disposition parameters (CL, V, etc.) of echinacea_purpurea itself. |
| popPK | Gorski_2004 | irrelevant | 0 | 0 | This is a drug-drug interaction study measuring the clearance of probe drugs (midazolam, caffeine, etc.) in the presence of echinacea, not a study reporting pharmacokinetic parameters for echinacea itself. |
| popPK | Jeong_2024 | relevant | 9 | 0 | The study reports the pharmacokinetic profile of chicoric acid (a major active ingredient of E. purpurea) in rats, but the specific quantitative PK parameters (CL, V, t1/2) are not present in the provided abstract evidence. |
| popPK | Kolev_2022 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of Echinacea purpurea in preventing viral infections, not a pharmacokinetic study, and contains no PK parameter values. |
| popPK | Kotula_2026 | irrelevant | 0 | 0 | The paper is a narrative review discussing phytochemistry and bioactivity, and explicitly notes that pharmacokinetic studies are a future priority, meaning no PK data are presented. |
| popPK | Matthias_2005 | relevant | 5 | 0 | The paper reports PK parameters (Tmax, Cmax) for alkamides from a mixture of Echinacea angustifolia and Echinacea purpurea, but specific numeric values for clearance (CL) or volume (V) are not present in the text provided. |
| popPK | Matthias_2007 | irrelevant | 4 | 0 | The study reports PK parameters (Tmax, T1/2, AUC, Cmax) but only provides specific numeric values for Tmax; key disposition parameters like CL and V are not quantified in the provided text. |
| popPK | Mia_2026 | irrelevant | 0 | 0 | The paper is a review of chicoric acid's pharmacology and pharmacokinetics, not a quantitative PK study of echinacea_purpurea itself, and no numeric PK parameters are provided. |
| popPK | Moltó_2011 | irrelevant | 1 | 0 | This is a drug-drug interaction study where Echinacea purpurea is the interfering agent and the quantitative PK parameters (GMRs) are reported only for the subject drug darunavir, not for Echinacea. |
| popPK | Penzak_2010 | irrelevant | 0 | 0 | The study focuses on the effect of Echinacea purpurea on the pharmacokinetics of co-administered drugs (lopinavir, ritonavir, midazolam, fexofenadine) rather than reporting quantitative disposition parameters (CL, V, ka) for Echinacea purpurea itself. |
| popPK | Piscitelli_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of fexofenadine, with Echinacea purpurea serving only as a co-administered herb in a drug-interaction context rather than the subject of PK modeling. |
| popPK | Riemma_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of Echinacea on cervical lesions, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Sahu_2026 | irrelevant | 1 | 0 | The paper is a review of chicoric acid (a metabolite/constituent) and does not provide quantitative PK parameters (CL, V, t1/2) for echinacea_purpurea itself. |
| popPK | Saifulazmi_2022 | irrelevant | 0 | 0 | The paper is a review of antiviral activity in medicinal plants and reports only in-vitro antiviral potency metrics (IC50, MIC) for echinacea_purpurea, not pharmacokinetic parameters. |
| popPK | Schumacher_1991 | irrelevant | 0 | 0 | The study investigates the immunological effects (non-specific cellular immunity) of Echinacea angustifolia in mice, not the pharmacokinetics or disposition parameters of Echinacea purpurea. |
| popPK | Shanaida_2026 | irrelevant | 0 | 0 | The paper is a review of herb-drug interactions via CYP450 and does not report original quantitative population-pharmacokinetic parameters (CL, V, ka, etc.) for echinacea_purpurea itself. |
| popPK | Sumer_2023 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of Echinacea purpurea for respiratory infections, not a pharmacokinetic study; no disposition parameters (CL, V, t1/2, etc.) are reported. |
| popPK | Vimalanathan_2022 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral activity (EC50/VC50) and molecular docking data for Echinacea purpurea, not pharmacokinetic disposition parameters. |
| popPK | Wagner_1984 | irrelevant | 0 | 0 | The paper describes immunostimulant activity and chemical isolation of polysaccharides, not pharmacokinetic disposition parameters. |
| popPK | Wagner_1985 | irrelevant | 0 | 0 | The study focuses on immunostimulating activity of polysaccharides in vitro/in vivo using granulocyte and carbon clearance tests, containing no pharmacokinetic parameters or models for echinacea_purpurea. |
| popPK | Wagner_2002 | irrelevant | 0 | 0 | The paper reports immunological efficacy (in vitro phagocytosis/chemoluminescence and in vivo carbon clearance) rather than the pharmacokinetic disposition parameters (CL, V, ka, t1/2) of echinacea_purpurea. |
| popPK | Woelkart_2006 | irrelevant | 4 | 2 | The study reports only Cmax and Tmax for alkamides without providing clearance, volume of distribution, or compartmental model parameters required for population PK. |
| popPK | Šutovská_2015 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of anti-asthmatic effects (bronchodilation and cytokine levels) in guinea pigs, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for echinacea purpurea. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bechinacea_purpurea%5D&amp;body=Drug%3A%20echinacea_purpurea%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_echinacea_purpurea%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 14:11 UTC</sub>
