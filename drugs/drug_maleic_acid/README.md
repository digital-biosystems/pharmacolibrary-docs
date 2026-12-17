<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Maleic acid&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;MaleicAcid_Hou2016_reference&quot;,&quot;label&quot;:&quot;Hou_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_maleic_acid/MaleicAcid_Hou2016_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Maleic acid

- **generic name:** Maleic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04299](https://go.drugbank.com/drugs/DB04299) · **PubChem:** [CID 444266](https://pubchem.ncbi.nlm.nih.gov/compound/444266)
- **molar mass:** 116.0722 g/mol (C4H4O4) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Maleic_acid">Wikipedia</a></small></p>

## Start here

> **Hou_2016_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> review reference. [Run it in the simulator](drugs/drug_maleic_acid/MaleicAcid_Hou2016_reference.md?tab=Simulation) · [record](drugs/drug_maleic_acid/MaleicAcid_Hou2016_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Hou_2016_reference](drugs/drug_maleic_acid/MaleicAcid_Hou2016_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Hou ML et al., Pharmacokinetics of Maleic Acid as a Fo…, Molecules (Basel, Switzerla… (2016) | [10.3390/molecules21030367](https://doi.org/10.3390/molecules21030367) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Wu_2016_reference](drugs/drug_maleic_acid/MaleicAcid_Wu2016_reference.md) | — | 1-compartment (no model) | 0 | Wu C et al., Pharmacokinetics and bioavailability of…, Drug metabolism and pharmac… (2016) | [10.1016/j.dmpk.2016.09.005](https://doi.org/10.1016/j.dmpk.2016.09.005) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM popPK screen).">mouse</span> | [Shalaby_2025_WI_38](drugs/drug_maleic_acid/pd_Shalaby_2025_WI_38.md) | human fetal lung fibroblast cells (WI-38) survivability ← maleic acid · direct sigmoid Emax (Hill) effect | — | Shalaby MM et al., Computational guided identification of…, BMC microbiology (2025) | [10.1186/s12866-025-04361-1](https://doi.org/10.1186/s12866-025-04361-1) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 14:02 | 13:32 | 1/1/0 | 1/0/0 | 0/0/0 | 492,123/37,716 | einfracz / qwen3.8-27b | 13 | 7/6 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 84 matched, 77 returned
- **screened:** 14  ·  **relevant:** 2
- **records:** 2  ·  extracted 1  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wu_2016.pdf` | Wu C et al., Pharmacokinetics and bioavailability of…, Drug metabolism and pharmac… (2016) | popPK | 10 | [10.1016/j.dmpk.2016.09.005](https://doi.org/10.1016/j.dmpk.2016.09.005) | [28340950](https://pubmed.ncbi.nlm.nih.gov/28340950) | The study reports quantitative PK parameters (MRT, bioavailability) for maleic acid in rats, with specific values provided in the abstract. |

<sub>queue written 2026-12-15 13:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Bander_1982 | irrelevant | 0 | 0 | The study investigates renal tubular physiology and acid-base handling in dogs, not the pharmacokinetic disposition parameters (CL, V, ka) of maleic acid. |
| popPK | Al-Bander_1985 | irrelevant | 0 | 0 | The study investigates renal tubular function and clearance of electrolytes/metabolites induced by maleic acid, not the pharmacokinetic disposition parameters (CL, V, ka) of maleic acid itself. |
| popPK | Al-Bander_1986 | irrelevant | 0 | 0 | The study focuses on renal tubular dysfunction and enzymuria induced by maleic acid, not on the pharmacokinetic disposition parameters (CL, V, etc.) of the drug itself. |
| popPK | Aminy_2026 | irrelevant | 0 | 0 | The study investigates the effect of toothpaste formulations on salivary calcium concentrations and does not report pharmacokinetic parameters for maleic acid. |
| popPK | Bertolotti_2001 | irrelevant | 0 | 0 | The study investigates the effect of surfomer (alpha-olefin maleic acid) on cholesterol metabolism and LDL transport, not the pharmacokinetic disposition parameters (CL, V, etc.) of maleic acid itself. |
| popPK | Brewer_1977 | irrelevant | 0 | 0 | The study investigates the effect of maleic acid on vitamin D metabolism (1,25(OH)2D3 synthesis) and does not report pharmacokinetic parameters (CL, V, etc.) for maleic acid itself. |
| popPK | Brewer_1983 | irrelevant | 0 | 0 | The study investigates the renal physiological effects (reabsorptive dysfunction) of maleic acid in rats, not its pharmacokinetic disposition parameters (CL, V, ka). |
| popPK | Carone_1985 | irrelevant | 0 | 0 | The study investigates renal tubular injury and solute diffusion mechanisms in rats using maleic acid as a nephrotoxin, not the pharmacokinetic disposition parameters of maleic acid itself. |
| popPK | Chen_2011 | irrelevant | 0 | 0 | The paper investigates the antifungal activity of tautomycin and related compounds (including maleic acid derivatives) against a fungus, not the pharmacokinetics of maleic acid. |
| popPK | Dalela_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of paclitaxel delivered via poly(styrene-co-maleic acid) nanoparticles, not the pharmacokinetics of maleic acid itself. |
| popPK | Enteshari_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of docetaxel, not maleic acid (which is only a component of the polymer name). |
| popPK | Fang_2007 | irrelevant | 0 | 0 | The paper discusses cancer therapy using ROS and heme oxygenase inhibitors, and mentions "styrene maleic acid" as a polymer component, but does not study the pharmacokinetics of the drug maleic acid. |
| popPK | Fang_2009 | irrelevant | 0 | 0 | The paper is a review on oxidative stress and cancer therapy, and maleic acid is only mentioned as part of a polymer name (styrene maleic acid), not as a subject drug for PK analysis. |
| popPK | Fujita_1978 | irrelevant | 0 | 0 | Maleic acid is used as a pharmacological agent to induce Fanconi syndrome, not as the subject of pharmacokinetic analysis. |
| popPK | Greish_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and efficacy of raloxifene (encapsulated in styrene-maleic acid micelles), not the pharmacokinetics of maleic acid itself. |
| popPK | Guha_2005 | irrelevant | 0 | 0 | The paper discusses a contraceptive/HIV prevention implant (RISUG) and does not report pharmacokinetic parameters for maleic acid. |
| popPK | Guntupalli_1991 | irrelevant | 0 | 0 | The study focuses on the mechanism of renal phosphorus transport and in-vitro membrane vesicle studies, not on the pharmacokinetic disposition parameters (CL, V, ka) of maleic acid. |
| popPK | Günther_1979 | irrelevant | 0 | 0 | The study focuses on the renal tubular handling (aminoaciduria) of maleic acid as a nephrotoxic agent in rats, not on its systemic pharmacokinetic parameters (CL, V, ka). |
| popPK | He_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oligomer-conjugated polymers (including one containing maleic acid) in mice, not the pharmacokinetics of maleic acid itself as a drug. |
| popPK | Kadyrov_2025 | irrelevant | 0 | 0 | The paper is a toxicology study measuring clinical chemistry parameters (e.g., ALT, AST) in rats, not a pharmacokinetic study reporting disposition parameters (CL, V, ka) for maleic acid. |
| popPK | Kim_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of levodopa, with maleic acid serving only as an excipient in the formulation, not as the subject drug. |
| popPK | Kimura_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a drug conjugate (smancs) and other anticancer agents, not maleic acid itself. |
| popPK | Kjaerheim_1996 | irrelevant | 0 | 0 | The paper studies the antiplaque and anti-inflammatory properties of mouthrinses containing a maleic acid copolymer (PVM-MA), not the pharmacokinetics of maleic acid itself. |
| popPK | Kodaira_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of anionized polyvinylpyrrolidone (PVP) derivatives, not maleic acid itself, which is only mentioned as a component of a previously reported co-polymer. |
| popPK | Kunimasa_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rhG-CSF conjugated to poly(styrene-co-maleic acid), not the pharmacokinetics of maleic acid itself. |
| popPK | Machová_2024 | irrelevant | 0 | 0 | The paper investigates the synthesis, characterization, and cytotoxicity of upconversion nanoparticles (UCNPs), not the pharmacokinetics of maleic acid. |
| popPK | Ogura_1996 | irrelevant | 0 | 0 | The study investigates the pathophysiological effects of hepatic ischemia and the protective role of coenzyme Q10 and styrene-co-maleic acid SOD, not the pharmacokinetics of maleic acid. |
| popPK | Ravnskov_1975 | irrelevant | 0 | 0 | The study uses maleic acid as a nephrotoxic agent to induce renal damage in pigs and measures proteinuria, not the pharmacokinetic parameters of maleic acid itself. |
| popPK | Rottet_2023 | irrelevant | 0 | 0 | The paper describes biochemical interactions of a bacterial transporter with heavy metals and hemin, containing no pharmacokinetic data for maleic acid. |
| popPK | Sanchez_2024 | irrelevant | 0 | 0 | The study focuses on the formulation of chitosan-maleic acid hydrogels and reports pharmacokinetics for dexamethasone, not maleic acid. |
| popPK | Scott_2025 | irrelevant | 0 | 0 | The paper describes the design of VHL ligands using a crowdsourcing platform and reports in vitro binding affinities, containing no pharmacokinetic data for maleic acid. |
| popPK | Simplicio_2025 | irrelevant | 0 | 0 | The study focuses on a copper(II) complex containing maleic acid as a ligand, not the pharmacokinetics of maleic acid itself, and only mentions in silico ADME without providing specific PK parameters for the drug. |
| popPK | Stanley-Samuelson_1991 | irrelevant | 0 | 0 | The study is an immunological investigation in insects where maleic acid is used as a negative control antioxidant, not a pharmacokinetic study of the drug. |
| popPK | Takeshita_1982 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of SMANCS (a conjugated neocarzinostatin), not maleic acid itself, and maleic acid is only a component of the polymer backbone. |
| popPK | Trestman_1985 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of peptide degradation where maleic acid is used as a test compound, not a pharmacokinetic study of maleic acid. |
| popPK | Uwai_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lithium in rats, using maleic acid only as an agent to induce Fanconi syndrome, not as the subject drug for PK parameter extraction. |
| popPK | Valadez-Lemus_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and formulation of amitriptyline nanoparticles, where maleic acid is only a component of the polymer carrier (PMVE/MA), not the subject drug. |
| popPK | Varsa_2023 | irrelevant | 0 | 0 | The study focuses on allopurinol (ALO) as the subject drug, with maleic acid (MLE) serving only as a co-formulant to create a salt, and no PK parameters for maleic acid itself are reported. |
| popPK | Varshosaz_2018_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of L-asparaginase conjugated to poly(styrene-co-maleic acid) nanoparticles, not the pharmacokinetics of maleic acid itself. |
| popPK | Wei_2019 | irrelevant | 0 | 0 | The study focuses on the development of 3D spheroid scaffolds for drug metabolism screening and does not report pharmacokinetic parameters for maleic acid as a subject drug. |
| popPK | Wen_1976 | irrelevant | 0 | 0 | The study investigates renal glucose transport mechanisms using maleic acid as a probe agent, not the pharmacokinetics of maleic acid itself. |
| popPK | Willis_2022 | irrelevant | 0 | 0 | The paper describes atmospheric chemistry and multiphase ozonolysis kinetics of maleic acid, not pharmacokinetic disposition parameters. |
| popPK | Wu_2014 | irrelevant | 0 | 0 | The paper describes a drug delivery system (micelles) containing maleic acid as a structural component, not a pharmacokinetic study of maleic acid as a subject drug. |
| popPK | Yamada_2013 | irrelevant | 0 | 0 | The study focuses on the efficacy of ME1071 (a maleic acid derivative) and biapenem in a mouse model, not the pharmacokinetics of maleic acid itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmaleic_acid%5D&amp;body=Drug%3A%20maleic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_maleic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 13:58 UTC</sub>
