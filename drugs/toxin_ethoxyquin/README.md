<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Ethoxyquin&quot;}]"></div>

# Ethoxyquin

- **generic name:** Ethoxyquin
- **T3DB:** [T3D4874](http://www.t3db.ca/toxins/T3D4874) · **PubChem:** [CID 3293](https://pubchem.ncbi.nlm.nih.gov/compound/3293)
- **groups:** experimental

## About

Ethoxyquin is an antioxidant used in animal feeds and for the preservation of colour in the production of chili powder, paprika and ground chilli. Ethoxyquin is formerly used as an agricultural pesticide/herbicide, now superseded. Also used as a post-harvest dip for apples and pears to prevent scald.

- **Category:** Pesticide, Industrial/Workplace Toxin, Food Toxin, Synthetic Toxin

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4874">T3DB T3D4874</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 91-53-2 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:48723">ChEBI 48723</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Gironde_2020_CAI](drugs/toxin_ethoxyquin/pd_Gironde_2020_CAI.md) | Cellular antioxidant index ← ethoxyquin · direct sigmoid Emax (Hill) effect | — | Gironde C et al., AOP1, a New Live Cell Assay for the Dir…, Antioxidants (Basel, Switze… (2020) | [10.3390/antiox9060471](https://doi.org/10.3390/antiox9060471) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Sershen_1997_3H_noradrenaline_release](drugs/toxin_ethoxyquin/pd_Sershen_1997_3H_noradrenaline_release.md) | [3H]noradrenaline release ← (-)-lobeline · direct sigmoid Emax (Hill) effect | — | Sershen H et al., Characterization of nicotinic receptors…, Neuroscience (1997) | [10.1016/s0306-4522(96)00425-3](https://doi.org/10.1016/s0306-4522(96)00425-3) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 07:35 | 13:56 | 0/0/0 | 2/0/0 | 0/0/0 | 277,801/8,595 | einfracz / qwen3.8-27b | 8 | 0/8 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 44 matched, 44 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Berntssen_2019.pdf` | Berntssen MHG et al., Modelling of the feed-to-fillet transfe…, Food additives & contaminan… (2019) | popPK | 9 | [10.1080/19440049.2019.1605208](https://doi.org/10.1080/19440049.2019.1605208) | [31063084](https://pubmed.ncbi.nlm.nih.gov/31063084) | The paper develops a PBPK model for ethoxyquin in salmon, but no specific numeric parameter values are present in the provided evidence text. |
| `Stoeckelhuber_2020.pdf` | Stoeckelhuber M et al., Development of a human biomonitoring me…, Archives of toxicology (2020) | popPK | 7 | [10.1007/s00204-020-02871-7](https://doi.org/10.1007/s00204-020-02871-7) | [32840639](https://pubmed.ncbi.nlm.nih.gov/32840639) | The paper reports toxicokinetic parameters and urinary recovery percentages (28.5%) for ethoxyquin and its metabolite, but the specific numeric kinetic values are described as determined without being listed in the provided evidence text. |
| `Sanders_2001.pdf` | Sanders JM et al., Comparative xenobiotic metabolism betwe…, Toxicological sciences : an… (2001) | pgx | 5 | [10.1093/toxsci/61.1.54](https://doi.org/10.1093/toxsci/61.1.54) | [11294974](https://www.ncbi.nlm.nih.gov/pubmed/11294974) | metadata signals extractable PGX data (CYP1A2) |

<sub>queue written 2026-12-06 07:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abou-Hadeed_2021 | irrelevant | 0 | 0 | The study is a toxicological outcome assessment measuring hematological and liver function markers (ALT, AST, etc.) rather than reporting quantitative toxicokinetic parameters like half-life, clearance, or partition coefficients for ethoxyquin. |
| popPK | Bernhard_2018 | irrelevant | 1 | 0 | The paper reports dose-response and toxicological outcomes (steatosis, BMDL, ADI) for ethoxyquin dimer exposure but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Bernhard_2019 | irrelevant | 0 | 0 | The study focuses on toxicity, dose-response, and tissue residues at the end of a 90-day exposure, and explicitly states that accumulation kinetics data are "not reported here." |
| popPK | Berntssen_2019 | relevant | 9 | 0 | The paper develops a PBPK model for ethoxyquin in salmon, but no specific numeric parameter values are present in the provided evidence text. |
| PGx | Buckley_2009 | not_relevant | 0 | 0 | The paper reports the induction of UGT mRNA expression by Nrf2 activators (including ethoxyquin) but does not measure or report any pharmacokinetic or pharmacodynamic parameters of ethoxyquin itself, nor does it analyze the effect of genetic variants on these parameters. |
| popPK | Cheeke_1985 | irrelevant | 0 | 0 | The study focuses on the toxicity of tansy ragwort and the protective effect of ethoxyquin, reporting no kinetic parameters for ethoxyquin itself. |
| popPK | Fudala_1986 | irrelevant | 0 | 0 | The paper studies nicotine-induced conditioned place preference and does not involve ethoxyquin or report any kinetic parameters for it. |
| popPK | Gao_2025 | irrelevant | 0 | 0 | The paper evaluates the antioxidant efficacy and lipid oxidative stability in feed matrices, not the toxicokinetic parameters (half-life, clearance, etc.) of ethoxyquin in a biological system. |
| popPK | Gironde_2020 | irrelevant | 0 | 0 | The paper reports an in vitro cellular antioxidant assay (AOP1) and provides EC50 values for antioxidant efficacy, but does not contain any toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for ethoxyquin. |
| popPK | Groopman_1987 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics and carcinogenesis of aflatoxin B1, with ethoxyquin mentioned only as a modifier/co-exposure in animal models, and no kinetic parameters for ethoxyquin are reported. |
| popPK | Groopman_1988 | irrelevant | 1 | 0 | Ethoxyquin is used as a tool to test an analytical method for aflatoxin DNA adducts, not as the subject substance with measured kinetic parameters. |
| popPK | Haustein_2000 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Jurima-Romet_2000 | not_relevant | 0 | 0 | The paper discusses CYP2D6 activity in pig liver using dextromethorphan, but does not mention ethoxyquin or any pharmacogenomic effect on its PK/PD. |
| popPK | Kim_1982 | irrelevant | 0 | 0 | The paper reports LD50 values (toxicity) and protective effects of ethoxyquin on pyrrolizidine alkaloid poisoning, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for ethoxyquin. |
| popPK | Kim_1984 | irrelevant | 0 | 0 | The study reports changes in thiol concentrations and LD50 values, which are biomarkers of exposure and toxicity outcomes, but does not contain any quantitative toxicokinetic parameters (half-life, rate constants, clearance, etc.) for ethoxyquin. |
| popPK | Kim_1985 | irrelevant | 0 | 0 | The study investigates the toxicology of lobeline sulfate, using ethoxyquin only as a pretreatment agent to test for interactions, rather than as the subject of kinetic analysis. |
| popPK | Kim_1985_2 | irrelevant | 0 | 0 | The paper reports toxicological effects (thiol induction, LD50 changes) but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for ethoxyquin. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | The paper is a dietary exposure and risk assessment study measuring pesticide residue concentrations in fish, and does not report toxicokinetic parameters (e.g., half-life, clearance) for ethoxyquin. |
| popPK | Lundebye_2010 | irrelevant | 1 | 2 | The paper reports residue concentrations in fish tissues (exposure/biomonitoring data) but does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for ethoxyquin. |
| PGx | Manson_1997 | not_relevant | 0 | 0 | The paper discusses ethoxyquin as a chemoprotective agent that induces drug-metabolizing enzymes, but it does not report pharmacogenomic effects (gene variants) on the PK or PD of ethoxyquin itself. |
| popPK | Murcia_2020 | irrelevant | 0 | 0 | The paper reports kinetic parameters (Vmax, Km, CLint) for the metabolism of Aflatoxin B1, not ethoxyquin; ethoxyquin is only mentioned as a historical inducer of the enzyme. |
| popPK | Neal_2003 | irrelevant | 3 | 0 | The study confirms that ethoxyquin distribution and retention are similar between sexes but does not report any specific quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Osorio-Yáñez_2012 | irrelevant | 0 | 0 | The paper focuses on benzo(a)pyrene metabolism and ethoxyquin is used only as a control inducer with no kinetic parameters reported. |
| popPK | Pluym_2023 | irrelevant | 0 | 0 | The paper is a human biomonitoring exposure study reporting population-level concentrations and daily intake of ethoxyquin metabolites without deriving or reporting specific toxicokinetic parameters such as half-life, clearance, or volume of distribution. |
| popPK | Pohjanvirta_1990 | irrelevant | 0 | 0 | The paper focuses on TCDD toxicity and lipid peroxidation in rats; ethoxyquin is mentioned only as a co-exposure/antioxidant comparator without any kinetic parameters provided for it. |
| popPK | ROSNICK_1965 | irrelevant | 0 | 0 | no_text gate: only 58 chars of text extracted (&lt; 400) |
| popPK | Raj_2005 | irrelevant | 0 | 0 | The paper studies the cough response to lobeline in humans and contains no data for ethoxyquin. |
| popPK | Rasmussen_1998 | irrelevant | 0 | 0 | The paper studies the self-administration of nicotinic compounds (nicotine, cocaine, etc.) in mice and does not mention ethoxyquin or provide any toxicokinetic parameters for it. |
| PGx | Rodrigues_1994 | not_relevant | 0 | 0 | The paper describes a method for measuring CYP2D6 activity using dextromethorphan, not the pharmacokinetics or pharmacodynamics of ethoxyquin. |
| popPK | Rosecrans_2018 | irrelevant | 0 | 0 | The paper is a review on S(-)-nicotine's discriminative stimulus properties and does not report any toxicokinetic parameters for ethoxyquin. |
| PGx | Sanders_2001 | not_relevant | 2 | 0 | The study reports that xenobiotic metabolism of ethoxyquin is not significantly altered between the transgenic and wild-type mouse lines, failing to report a pharmacogenomic effect. |
| popPK | Scherer_2026 | irrelevant | 2 | 1 | The paper is an analytical method development for measuring ethoxyquin metabolites in urine, and while it references a small human metabolism study (Stoeckelhuber et al. 2020) with qualitative excretion percentages (28.5% in 48h), it does not report its own quantitative kinetic parameters (e.g., half-life, clearance, rate constants) for ethoxyquin disposition. |
| popPK | Sershen_1997 | irrelevant | 0 | 0 | The paper studies nicotinic receptors and noradrenaline release in rat hippocampus and does not mention ethoxyquin. |
| popPK | Stoeckelhuber_2020 | relevant | 7 | 0 | The paper reports toxicokinetic parameters and urinary recovery percentages (28.5%) for ethoxyquin and its metabolite, but the specific numeric kinetic values are described as determined without being listed in the provided evidence text. |
| popPK | Sun_2025 | irrelevant | 0 | 0 | The paper describes an analytical method (immunochromatographic assay) for detecting ethoxyquin residues in food samples and does not report any toxicokinetic parameters such as half-life, clearance, or tissue partitioning. |
| popPK | Tani_1998 | irrelevant | 0 | 0 | The study investigates nicotinic receptor-mediated acetylcholine release in rats and does not contain any data or parameters related to ethoxyquin. |
| popPK | Wilson_1979 | irrelevant | 0 | 0 | The paper reports ethoxyquin as a co-exposure/inhibitor affecting thiabendazole kinetics and efficacy, but does not report quantitative kinetic parameters (half-life, clearance, etc.) for ethoxyquin itself. |
| popPK | Xiao_2024 | irrelevant | 0 | 0 | The paper is a feed trial assessing growth, antioxidant status, and gut morphology in broilers, and reports no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for ethoxyquin. |
| popPK | unknown_2015 | irrelevant | 1 | 0 | The paper is a safety assessment/efficacy review that discusses the substance ethoxyquin but contains no quantitative toxicokinetic parameters (half-lives, clearance, partition coefficients, etc.), only qualitative statements about rapid absorption and toxicity thresholds. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bethoxyquin%5D&amp;body=Drug%3A%20ethoxyquin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_ethoxyquin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
