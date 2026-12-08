<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Endrin&quot;}]"></div>

# Endrin

- **generic name:** Endrin
- **T3DB:** [T3D0041](http://www.t3db.ca/toxins/T3D0041) · **PubChem:** [CID 3048](https://pubchem.ncbi.nlm.nih.gov/compound/3048)

## About

Endrin has been found as a contaminant throughout the environment, including foodstuffs, fish, human milk, etc. Endrin belongs to the family of Benzoxepines. These are organic compounds containing a benzene ring fused to an oxepine ring (unsaturated seven-member heterocycle with one oxygen atom replacing a carbon atom.).

- **Category:** Pesticide, Pollutant, Food Toxin, Synthetic Toxin
- **Route of exposure:** oral
- **Sources and uses:** Endrin is used as a pesticide.
- **Mechanism of toxicity:** Endrin antagonizes the action of the neurotransmitter gamma-aminobutyric acid (GABA) acting at the GABA-A receptors, effectively blocking the GABA-induced uptake of chloride ions and causing hyperexcitability of the central nervous system. Endrin also inhibits Na+ K+ ATPase and Ca2+ and Mg2+ ATPase which are essential for the transport of calcium across membranes. …
- **Health effects:** Endrin poisoning affects primarily the nerve system. Exposure causes various harmful effects including hyperexcitability, severe central nervous system damage, and death. …
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.
- **Minimal risk levels (ATSDR):** Intermediate Oral: 0.002 mg/kg/day
Chronic Oral: 0.0003 mg/kg/day
- **Acute toxicity:** LD50: 3 mg/kg (Oral, Rat) 
LD50: 12 mg/kg (Dermal, Rat)
- **Treatment:** Treatment is symptomatic, aimed at controlling convulsions, coma, and respiratory depression. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0041">T3DB T3D0041</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 72-20-8</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">other animal</span> | [THEVASAGAYAM_1957_mortality](drugs/toxin_endrin/pd_THEVASAGAYAM_1957_mortality.md) | mortality ← endrin · categorical (graded) response model | — | THEVASAGAYAM ES, Toxicity of some newer insecticides to…, Bulletin of the World Healt… (1957) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">other animal</span> | [THEVASAGAYAM_1957_mortality_2](drugs/toxin_endrin/pd_THEVASAGAYAM_1957_mortality_2.md) | mortality ← endrin · categorical (graded) response model | — | THEVASAGAYAM ES, Toxicity of some newer insecticides to…, Bulletin of the World Healt… (1957) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 08:57 | 11:02 | 0/0/0 | 2/0/0 | 0/0/0 | 177,621/8,132 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 64 matched, 64 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akoto_2013 | irrelevant | 0 | 0 | The paper is a residue analysis and health risk assessment study measuring pesticide concentrations in food crops, containing no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for endrin in any biological system. |
| popPK | Arisekar_2021 | irrelevant | 0 | 0 | The paper is an environmental contamination and risk assessment study reporting pesticide concentrations in water, sediment, and fish, but it contains no toxicokinetic parameters (half-lives, rate constants, etc.) for endrin. |
| popPK | Bagchi_1995 | irrelevant | 0 | 0 | The paper reports oxidative stress markers (lipid peroxidation, DNA breaks) and cell damage, but contains no quantitative toxicokinetic parameters such as half-lives, rate constants, or clearance for endrin. |
| popPK | Bagchi_1996 | irrelevant | 0 | 0 | The paper reports on heat shock protein gene induction and oxidative stress markers, not toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for endrin. |
| popPK | Bagchi_1997 | irrelevant | 0 | 0 | The paper reports on protein kinase C activation (a biochemical toxicodynamic endpoint) rather than quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for endrin. |
| popPK | Bagchi_2000 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bagchi_2002 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bajt_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bedi_2013 | irrelevant | 0 | 0 | The paper reports only static residue concentrations in human breast milk for risk assessment, with no kinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Boada_2007 | irrelevant | 0 | 0 | The study is an epidemiological association between pesticide body burdens and IGF-I levels, providing no toxicokinetic parameters for endrin. |
| popPK | Brown_1992 | irrelevant | 0 | 0 | The paper is an epidemiological mortality study reporting standardized mortality ratios for cancer, with no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for endrin. |
| popPK | Cañas_2002 | irrelevant | 2 | 2 | The paper reports concentrations of endrin in snake eggs after exposure to contaminated nest material, but provides no kinetic parameters (half-lives, rate constants, clearance) required for toxicokinetic modeling. |
| popPK | Chang_2018 | irrelevant | 0 | 0 | The paper reports environmental and dietary exposure concentrations (risk assessment) but does not provide any quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for endrin. |
| popPK | Cindoruk_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Cole_1986 | irrelevant | 0 | 0 | The paper investigates the mechanism of toxicity (GABA receptor binding) and convulsant action in mice, reporting binding inhibition percentages and LD50 correlations rather than quantitative toxicokinetic parameters (half-life, clearance, Vd) for endrin. |
| popPK | Dang_2016 | irrelevant | 0 | 0 | The paper focuses on p,p'-DDE and dieldrin in the laboratory study, while endrin is only mentioned as a component of the 'Drins' sum in the field study without specific quantitative kinetic parameters or time-course data for endrin alone. |
| popPK | Ding_2019 | irrelevant | 0 | 0 | The paper reports ecological bioaccumulation factors and trophic magnification for endrin in fish, which are environmental exposure metrics rather than physiological toxicokinetic parameters (half-life, clearance, rate constants). |
| popPK | Dinnel_1989 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Doong_1999 | irrelevant | 0 | 0 | The paper is an exposure study measuring dietary intake and food residues of endrin, containing no toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Espín_2012 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Fiedler_2023 | irrelevant | 0 | 0 | The paper reports concentration trends and exposure levels of endrin in human milk but provides no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients). |
| popPK | Filippi_2021 | irrelevant | 0 | 0 | The paper reports blood concentrations (biomonitoring levels) and health outcomes in humans but provides no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for endrin. |
| popPK | Gui_2014 | irrelevant | 0 | 0 | The paper reports static tissue concentrations of POPs (including endrin) in dolphins but provides no quantitative toxicokinetic parameters such as half-lives, rate constants, or partition coefficients. |
| popPK | Hall_1981 | irrelevant | 0 | 0 | The paper reports acute toxicity endpoints (LC50/EC50) rather than quantitative toxicokinetic parameters such as half-lives, clearance, or partition coefficients. |
| popPK | Hassoun_1993 | irrelevant | 0 | 0 | The paper measures toxicodynamic endpoints (lipid peroxidation and DNA damage) rather than toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Hermanutz_1978 | irrelevant | 2 | 1 | The paper reports a single static bioaccumulation factor (residue-to-water ratio) from a chronic toxicity study but lacks standard kinetic parameters such as half-life, rate constants, or clearance rates. |
| popPK | Huang_2006 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Ikayaja_2024 | irrelevant | 0 | 0 | The paper reports environmental concentrations of endrin in river water and ecological impacts on macroinvertebrates, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for the substance. |
| popPK | Jarvinen_1988 | irrelevant | 0 | 0 | The paper reports ecotoxicity (LC50, NOEC/LOEC) values for fathead minnows but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Kuramochi_2006 | irrelevant | 0 | 0 | The paper reports chemical property predictions (solubility, logP) using the UNIFAC model, which are physicochemical parameters, not biological toxicokinetic parameters (half-life, clearance, partition coefficients in tissues, etc.). |
| popPK | Liu_2007 | irrelevant | 0 | 0 | The paper describes a chemical absorbent for removing endrin from water and reports no toxicokinetic parameters in humans or animals. |
| popPK | Massone_2023 | irrelevant | 0 | 0 | The paper reports static residue concentrations of endrin in sardine tissue (biomonitoring) but contains no kinetic parameters such as half-lives, clearance, or elimination rate constants. |
| popPK | Matuo_1992 | irrelevant | 0 | 0 | The paper reports cross-sectional residue concentrations in human milk and explicitly states that endrin was not detected in any samples. |
| popPK | Murray_2010 | irrelevant | 0 | 0 | The paper is a review of occurrence and toxicity priorities for trace pollutants, with no quantitative toxicokinetic parameters reported for endrin. |
| PGx | Nicklisch_2021 | not_relevant | 0 | 0 | The paper studies the inhibition of a transporter by the pesticide endrin in tuna, not a pharmacogenomic effect of a human gene variant on the PK/PD of endrin. |
| popPK | Nougadère_2012 | irrelevant | 0 | 0 | The paper is a dietary exposure assessment reporting residue levels in food, with no toxicokinetic parameters for endrin. |
| popPK | Odabasi_2012 | irrelevant | 0 | 0 | The paper reports octanol-air partition coefficients for endrin, which is a physicochemical property relevant to environmental fate models, not a biological toxicokinetic parameter (e.g., clearance, half-life, tissue concentration) in a living subject. |
| popPK | Otchere_2005 | irrelevant | 0 | 0 | The paper reports residue concentrations in bivalves but does not provide any kinetic parameters such as half-life, clearance, or partition coefficients for endrin. |
| popPK | Panseri_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Pelić_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Polanco_2017 | irrelevant | 0 | 0 | The paper reports static concentration levels of endrin in breast milk samples but contains no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Ramos_2017 | irrelevant | 0 | 0 | The paper is a population exposure study reporting serum concentrations of endrin in humans, but it contains no toxicokinetic parameters (half-lives, clearance, partition coefficients, etc.). |
| popPK | Rivas-Hernández_2018 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Roche_2009 | irrelevant | 0 | 0 | The paper is an ecotoxicological assessment reporting environmental concentrations and biomarker correlations in fish and prawns, not toxicokinetic parameters for endrin as a subject substance. |
| popPK | Rosa_1996 | irrelevant | 0 | 0 | The paper reports cytotoxicity endpoints (cell death, calcium levels) in cell cultures, not toxicokinetic parameters (half-life, clearance, partition coefficients) for endrin. |
| popPK | Ruiz-Toledo_2018 | irrelevant | 0 | 0 | The paper reports static residue concentrations of endrin in honey and pollen, not quantitative toxicokinetic parameters (half-lives, rate constants, etc.). |
| popPK | Sanguos_2023 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Saxena_2005 | irrelevant | 0 | 0 | The paper focuses on molecular geometry, charge distribution, and vibrational modes to explain bioactivity, reporting no quantitative toxicokinetic parameters (half-lives, clearance, etc.) for endrin. |
| popPK | Schmitt_1990 | irrelevant | 0 | 0 | The paper reports environmental residue concentrations in fish tissue but provides no toxicokinetic parameters (half-life, clearance, etc.) for endrin. |
| popPK | Schmitt_1999 | irrelevant | 0 | 0 | The paper is an environmental biomonitoring study reporting residue concentrations in fish tissue, containing no toxicokinetic parameters (half-lives, clearance, partition coefficients, etc.) for endrin. |
| popPK | Schmitt_2002 | irrelevant | 0 | 0 | The paper reports static residue concentrations in fish from a monitoring program and contains no toxicokinetic parameters such as half-lives, rate constants, or partition coefficients for endrin. |
| popPK | Shore_1994 | irrelevant | 0 | 0 | This is a review of ecotoxicological impacts and does not report specific quantitative toxicokinetic parameters (e.g., half-lives, rate constants, partition coefficients) for endrin. |
| popPK | Sundhar_2023 | irrelevant | 0 | 0 | The paper is an environmental exposure and risk assessment study reporting pesticide residues in seaweed, with no toxicokinetic parameters for endrin. |
| popPK | THEVASAGAYAM_1957 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Vizuete_2018 | irrelevant | 1 | 5 | The paper reports static adipose tissue concentrations of endrin in wild gulls to assess environmental contamination, but does not provide quantitative kinetic parameters such as half-lives, rate constants, or partition coefficients. |
| popPK | Wasser_2015 | irrelevant | 0 | 0 | The paper reports that endrin was not detected at detectable levels in pooled breast milk samples and contains no quantitative kinetic parameters. |
| PGx | Webb_1967 | not_relevant | 2 | 5 | The paper reports an acquired tolerance to endrin likely due to induction rather than a specific pharmacogenomic variant effect on PK/PD. |
| popPK | Witczak_2015 | irrelevant | 0 | 0 | The paper is a food exposure/risk assessment study that measures pesticide residues in cheese and calculates intake, containing no toxicokinetic parameters for endrin. |
| popPK | Wu_2014 | irrelevant | 0 | 0 | The paper reports environmental concentrations of endrin in groundwater and associated health risks, but contains no toxicokinetic parameters such as half-lives, clearance, or partition coefficients. |
| popPK | Yehouenou_2013 | irrelevant | 0 | 0 | The study reports pesticide residue levels in fish and associated human health risk assessments, but does not provide any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for endrin. |
| popPK | Zhao_2013 | irrelevant | 0 | 0 | The paper reports static residue concentrations in fish tissues (exposure/bioaccumulation status) rather than quantitative kinetic parameters like half-life or rate constants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bendrin%5D&amp;body=Drug%3A%20endrin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_endrin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
