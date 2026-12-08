<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;beta Endosulfan&quot;}]"></div>

# beta Endosulfan

- **generic name:** beta Endosulfan
- **T3DB:** [T3D0067](http://www.t3db.ca/toxins/T3D0067) · **PubChem:** [CID 6434141](https://pubchem.ncbi.nlm.nih.gov/compound/6434141)

## About

Endosulfan, beta is one of two stereoisomers of endosulfan. Endosulfan is an organochlorine insecticide and acaricide. It is used to control insects on food and non-food crops and as a wood preservative. …

- **Category:** Pesticide, Pollutant, Food Toxin, Synthetic Toxin
- **Route of exposure:** oral, inhalation, dermal
- **Sources and uses:** Endosulfan is used as an insecticide, acaricide, and in wood preservatives.
- **Mechanism of toxicity:** Endosulfan antagonizes the action of the neurotransmitter gamma-aminobutyric acid (GABA) acting at the GABA-A receptors, effectively blocking the GABA-induced uptake of chloride ions. Endosulfan also inhibits Na+ K+ ATPase and Ca2+ and Mg2+ ATPase which are essential for the transport of calcium across membranes. …
- **Health effects:** Endosulfan is a neurotoxin and damages the central nervous system, causing effects such as intermittent muscle twitching and myoclonic jerking. Endosulfan can also damage the kidneys, testes, and liver, and may possibly affect the body's ability to fight infection. …
- **Lethal dose:** 50 to 500 mg/kg for an adult human.
- **Minimal risk levels (ATSDR):** Intermediate Oral: 0.005 mg/kg/day 
Chronic Oral: 0.002 mg/kg/day
- **Acute toxicity:** LD50: 18 mg/kg (Oral, Rat) 
LD50: 34 mg/kg (Dermal, Rat) 
LD50: 8 mg/kg (Intraperitoneal, Rat) 
LD50: 360 mg/kg (Subcutaneous, Rabbit) 
LC50: 80 mg/m3 over 4 hours (Inhalation, Rat)
- **Treatment:** Treatment is symptomatic, aimed at controlling convulsions, coma, and respiratory depression. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0067">T3DB T3D0067</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 33213-65-9</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| beta Endosulfan | parent | 173 | — | the paper | [6434141](https://pubchem.ncbi.nlm.nih.gov/compound/6434141) | Berntssen_2008 |
| beta_endosulfan (beta-endosulfan) | metabolite | 406.9 | C9H6Cl6O3S | PubChem | [6434141](https://pubchem.ncbi.nlm.nih.gov/compound/6434141) | Berntssen_2008, Gupta_1979 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rabbit" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Gupta_1979_reference](drugs/toxin_beta_endosulfan/BetaEndosulfan_Gupta1979_reference.md) | held back | 1-compartment, IV | 2 | Gupta PK et al., Pharmacokinetis of alpha- and beta-isom…, Drug metabolism and disposi… (1979) | — |
| <span class="pk-rf" hidden data-species="fish" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Berntssen_2008_reference](drugs/toxin_beta_endosulfan/BetaEndosulfan_Berntssen2008_reference.md) | — | 1-compartment (no model) | 1 | Berntssen MH et al., Accumulation and elimination kinetics o…, Aquatic toxicology (Amsterd… (2008) | [10.1016/j.aquatox.2007.10.006](https://doi.org/10.1016/j.aquatox.2007.10.006) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">fish</span> | [Pablo_2009_LC50](drugs/toxin_beta_endosulfan/pd_Pablo_2009_LC50.md) | Mortality ← endosulfan · time-to-event model | — | Pablo F et al., Endosulfan application to a stream meso…, Archives of environmental c… (2009) | [10.1007/s00244-008-9251-1](https://doi.org/10.1007/s00244-008-9251-1) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 02:54 | 5:36 | 1/1/0 | 1/0/0 | 0/0/0 | 130,296/14,238 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 41 matched, 41 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Berntssen_2008.pdf` | Berntssen MH et al., Accumulation and elimination kinetics o…, Aquatic toxicology (Amsterd… (2008) | popPK | 10 | [10.1016/j.aquatox.2007.10.006](https://doi.org/10.1016/j.aquatox.2007.10.006) | [18045704](https://pubmed.ncbi.nlm.nih.gov/18045704) | The paper explicitly reports quantitative uptake and elimination rate constants for beta-endosulfan in Atlantic salmon. |
| `Boereboom_1998.pdf` | Boereboom FT et al., Nonaccidental endosulfan intoxication:…, Journal of toxicology. Clin… (1998) | popPK | 10 | [10.3109/15563659809028031](https://doi.org/10.3109/15563659809028031) | [9711201](https://pubmed.ncbi.nlm.nih.gov/9711201) | The paper reports toxicokinetic calculations including clearance for beta-endosulfan in a human case, but the specific numeric values are not present in the provided evidence text. |
| `Gupta_1979.pdf` | Gupta PK et al., Pharmacokinetis of alpha- and beta-isom…, Drug metabolism and disposi… (1979) | popPK | 10 |  | [35329](https://pubmed.ncbi.nlm.nih.gov/35329) | The paper explicitly reports quantitative pharmacokinetic parameters (half-life, clearance, volume of distribution) for beta-endosulfan in rabbits. |
| `Chata_2019.pdf` | Chata C et al., Blood pharmacokinetic of 17 common pest…, Archives of toxicology (2019) | popPK | 8 | [10.1007/s00204-019-02546-y](https://doi.org/10.1007/s00204-019-02546-y) | [31428841](https://pubmed.ncbi.nlm.nih.gov/31428841) | The paper reports blood pharmacokinetic parameters for beta_endosulfan in rats, but specific numeric values for beta_endosulfan (e.g., exact half-life or clearance) are not explicitly listed in the abstract, likely residing in the full text tables or figures. |
| `Lee_2006.pdf` | Lee HK et al., Stereoselective metabolism of endosulfa…, Drug metabolism and disposi… (2006) | pgx | 7 | [10.1124/dmd.105.009134](https://doi.org/10.1124/dmd.105.009134) | [16581944](https://www.ncbi.nlm.nih.gov/pubmed/16581944) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |

<sub>queue written 2026-12-06 02:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Appenzeller_2017 | irrelevant | 2 | 5 | The study reports dose-concentration slopes and concentrations in hair, plasma, and urine for a mixture including beta-endosulfan, but does not provide specific toxicokinetic parameters (half-life, clearance, rate constants) for beta-endosulfan itself. |
| popPK | Ballesteros_2011 | irrelevant | 0 | 0 | The study reports tissue distribution and metabolic ratios after a single 24-hour exposure but does not provide quantitative kinetic parameters (e.g., rate constants, half-lives, or partition coefficients) for beta-endosulfan. |
| popPK | Boereboom_1998 | relevant | 10 | 0 | The paper reports toxicokinetic calculations including clearance for beta-endosulfan in a human case, but the specific numeric values are not present in the provided evidence text. |
| popPK | Casabar_2006 | irrelevant | 0 | 0 | The paper reports kinetic parameters for endosulfan-alpha, not the target substance beta-endosulfan. |
| popPK | Chata_2019 | relevant | 8 | 4 | The paper reports blood pharmacokinetic parameters for beta_endosulfan in rats, but specific numeric values for beta_endosulfan (e.g., exact half-life or clearance) are not explicitly listed in the abstract, likely residing in the full text tables or figures. |
| popPK | Da_2020 | irrelevant | 3 | 0 | The paper reports qualitative distribution patterns and tissue concentrations (steady state) but lacks specific quantitative kinetic parameters (half-life, rate constants, partition coefficients) for beta-endosulfan. |
| popPK | Filippi_2021 | irrelevant | 0 | 0 | The paper is a cross-sectional epidemiological study reporting only steady-state body burdens (concentrations) in human blood, without any quantitative toxicokinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Flores-Ramírez_2017 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Hashizume_2010 | not_relevant | 0 | 0 | The paper investigates in vitro genotoxicity and metabolic pathways (CYP3A4) in cell lines, not the effect of human gene variants on the PK or PD parameters of beta-endosulfan in a pharmacogenomic context. |
| PGx | Lee_2006 | not_relevant | 2 | 1 | The study reports stereoselective metabolism rates for endosulfan isomers but does not report pharmacogenomic associations (gene variants/genotypes) affecting PK parameters. |
| popPK | Ma_2023 | irrelevant | 0 | 0 | The paper is a mixture risk assessment that does not report any quantitative toxicokinetic parameters for beta_endosulfan; the substance does not appear in the provided text or parameter lines. |
| popPK | Menezes_2017 | irrelevant | 2 | 0 | The paper is a review of endosulfan (generic, not specifically beta-isomer) that describes clinical management and qualitative PK but contains no specific numeric toxicokinetic parameters in the provided evidence. |
| PGx | Niwa_2014 | not_relevant | 1 | 2 | The paper uses molecular docking to compare CYP3A4 and CYP3A5 activities but does not report a specific human gene variant (genotype) causing a change in beta_endosulfan pharmacokinetics or pharmacodynamics. |
| popPK | Saha_2013 | irrelevant | 0 | 0 | The paper reports adsorption kinetics of pesticides onto clay materials in a non-biological system, not toxicokinetic parameters (half-life, clearance, partition coefficients) in living organisms. |
| popPK | Wasswa_2010 | irrelevant | 0 | 0 | The paper investigates the sorption of endosulfan on container walls in chemical mixtures, which is a physicochemical/environmental study, and does not report any biological toxicokinetic parameters (half-life, clearance, PBPK, etc.) for humans or animals. |
| popPK | Wilson_1998 | irrelevant | 0 | 0 | The paper reports kinetic parameters for testosterone (the substrate) under endosulfan exposure, not the toxicokinetics of endosulfan itself. |
| popPK | de_2026 | irrelevant | 0 | 0 | The paper reports atmospheric environmental monitoring data and temporal trends for POPs, not toxicokinetic parameters in biological systems. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbeta_endosulfan%5D&amp;body=Drug%3A%20beta_endosulfan%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_beta_endosulfan%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 02:52 UTC</sub>
