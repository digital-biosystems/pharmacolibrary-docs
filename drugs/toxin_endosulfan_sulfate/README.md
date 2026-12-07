<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Endosulfan sulfate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;EndosulfanSulfate_Berntssen2008_reference&quot;,&quot;label&quot;:&quot;Berntssen_2008_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_endosulfan_sulfate/EndosulfanSulfate_Berntssen2008_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Endosulfan sulfate

- **generic name:** Endosulfan sulfate
- **T3DB:** [T3D0055](http://www.t3db.ca/toxins/T3D0055) · **PubChem:** [CID 13940](https://pubchem.ncbi.nlm.nih.gov/compound/13940)

## About

Endosulfan sulfate is one of the primary metabolites of endosulfan. Endosulfan is a organochlorine insecticide and acaricide. It is used to control insects on food and non-food crops and also as a wood preservative. …

- **Category:** Pesticide, Pollutant, Food Toxin, Synthetic Toxin
- **Route of exposure:** oral, inhalation, dermal
- **Sources and uses:** Endosulfan is used as an insecticide, acaricide, and in wood preservatives.
- **Mechanism of toxicity:** Endosulfan sulfate antagonizes the action of the neurotransmitter gamma-aminobutyric acid (GABA) acting at the GABA-A receptors, effectively blocking the GABA-induced uptake of chloride ions. Endosulfan sulfate also inhibits Na+ K+ ATPase and Ca2+ and Mg2+ ATPase which are essential for the transport of calcium across membranes. …
- **Health effects:** Endosulfan is a neurotoxin and damages the central nervous system, causing effects such as intermittent muscle twitching and myoclonic jerking. Endosulfan can also damage the kidneys, testes, and liver, and may possibly affect the body's ability to fight infection. …
- **Treatment:** Treatment is symptomatic, aimed at controlling convulsions, coma, and respiratory depression. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0055">T3DB T3D0055</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 1031-07-8</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| Endosulfan sulfate | parent | 422.903 | C9H6Cl6O4S | PubChem | [13940](https://pubchem.ncbi.nlm.nih.gov/compound/13940) | Berntssen_2008 |
| Endosulfan | metabolite | 406.904 | C9H6Cl6O3S | PubChem | [3224](https://pubchem.ncbi.nlm.nih.gov/compound/3224) | Berntssen_2008 |

## Start here

> **Berntssen_2008_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> seawater adapted Atlantic salmon. [Run it in the simulator](drugs/toxin_endosulfan_sulfate/EndosulfanSulfate_Berntssen2008_reference.md?tab=Simulation) · [record](drugs/toxin_endosulfan_sulfate/EndosulfanSulfate_Berntssen2008_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="fish" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span> | [Berntssen_2008_reference](drugs/toxin_endosulfan_sulfate/EndosulfanSulfate_Berntssen2008_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Berntssen MH et al., Accumulation and elimination kinetics o…, Aquatic toxicology (Amsterd… (2008) | [10.1016/j.aquatox.2007.10.006](https://doi.org/10.1016/j.aquatox.2007.10.006) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Quansah_2016_wheezing](drugs/toxin_endosulfan_sulfate/pd_Quansah_2016_wheezing.md) | wheezing ← endosulfan sulfate · categorical (graded) response model | — | Quansah R et al., Associations between pesticide use and…, Environmental research (2016) | [10.1016/j.envres.2016.06.013](https://doi.org/10.1016/j.envres.2016.06.013) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 08:46 | 7:56 | 1/0/0 | 1/0/0 | 0/0/0 | 147,384/16,075 | einfracz / qwen3.8-27b | 4 | 1/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 47 matched, 47 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Berntssen_2008.pdf` | Berntssen MH et al., Accumulation and elimination kinetics o…, Aquatic toxicology (Amsterd… (2008) | popPK | 8 | [10.1016/j.aquatox.2007.10.006](https://doi.org/10.1016/j.aquatox.2007.10.006) | [18045704](https://pubmed.ncbi.nlm.nih.gov/18045704) | The paper reports kinetic parameters (uptake and elimination rate constants) for endosulfan in Atlantic salmon, including the metabolite endosulfan sulfate, with specific numeric values provided in the text. |
| `Boereboom_1998.pdf` | Boereboom FT et al., Nonaccidental endosulfan intoxication:…, Journal of toxicology. Clin… (1998) | popPK | 5 | [10.3109/15563659809028031](https://doi.org/10.3109/15563659809028031) | [9711201](https://pubmed.ncbi.nlm.nih.gov/9711201) | The paper describes toxicokinetic calculations for endosulfan sulfate in a human case, but specific numeric parameter values (half-lives, clearance) are not explicitly listed in the provided evidence text, likely residing in figures or tables not included. |
| `Quansah_2016.pdf` | Quansah R et al., Associations between pesticide use and…, Environmental research (2016) | pd | 5 | [10.1016/j.envres.2016.06.013](https://doi.org/10.1016/j.envres.2016.06.013) | [27318967](https://www.ncbi.nlm.nih.gov/pubmed/27318967) | metadata signals extractable PD data (exposure-response) |
| `Casabar_2006.pdf` | Casabar RC et al., Metabolism of endosulfan-alpha by human…, Drug metabolism and disposi… (2006) | pgx | 7 | [10.1124/dmd.106.010199](https://doi.org/10.1124/dmd.106.010199) | [16855053](https://www.ncbi.nlm.nih.gov/pubmed/16855053) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Lee_2006.pdf` | Lee HK et al., Stereoselective metabolism of endosulfa…, Drug metabolism and disposi… (2006) | pgx | 7 | [10.1124/dmd.105.009134](https://doi.org/10.1124/dmd.105.009134) | [16581944](https://www.ncbi.nlm.nih.gov/pubmed/16581944) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |

<sub>queue written 2026-12-06 08:44 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aver_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Ballesteros_2011 | irrelevant | 0 | 0 | The paper reports the metabolism of the parent compound endosulfan to form endosulfan sulfate, but does not report quantitative kinetic parameters (half-life, clearance, etc.) for endosulfan sulfate itself as the subject substance. |
| popPK | Boereboom_1998 | relevant | 5 | 3 | The paper describes toxicokinetic calculations for endosulfan sulfate in a human case, but specific numeric parameter values (half-lives, clearance) are not explicitly listed in the provided evidence text, likely residing in figures or tables not included. |
| popPK | Casabar_2006 | irrelevant | 4 | 9 | The paper reports metabolic parameters (Vmax, Km) for the *formation* of endosulfan sulfate from endosulfan-alpha, not the toxicokinetic parameters (clearance, half-life, distribution) of endosulfan sulfate itself. |
| PGx | Casabar_2006 | not_relevant | 0 | 0 | The paper describes the metabolism of endosulfan-alpha to endosulfan sulfate and its use as a CYP450 probe, but does not report pharmacokinetic or pharmacodynamic parameters of endosulfan_sulfate itself. |
| PGx | Casabar_2010 | not_relevant | 0 | 0 | The paper investigates the induction of CYP enzymes by endosulfan sulfate but does not report any pharmacogenomic effects (gene variant/genotype differences) on the PK or PD parameters of endosulfan sulfate itself. |
| popPK | Da_2020 | relevant | 3 | 2 | The paper reports tissue concentrations of endosulfan sulfate in fish after exposure, which implies kinetic distribution data, but specific numeric values for rate constants or half-lives are not present in the abstract/evidence provided. |
| popPK | Espín_2012 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Filippi_2021 | irrelevant | 0 | 0 | The paper is an epidemiological exposure study reporting static body burdens (concentrations) in humans, with no kinetic parameters (half-life, clearance, etc.) for endosulfan sulfate. |
| popPK | Flores-Ramírez_2017 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Hashizume_2010 | not_relevant | 0 | 0 | The paper describes a general in vitro genotoxicity methodology using CYP expressers and does not report any human gene variant affecting the pharmacokinetics or pharmacodynamics of endosulfan sulfate. |
| PGx | Lee_2006 | not_relevant | 0 | 0 | The paper characterizes enzyme isoforms (CYPs) responsible for metabolism but does not report any pharmacogenomic effects from gene variants or genotypes on pharmacokinetic parameters. |
| popPK | Massone_2023 | irrelevant | 0 | 0 | The paper is a biomonitoring study reporting static concentrations of POPs in fish muscle tissue, containing no toxicokinetic parameters such as half-lives, rate constants, or clearance values. |
| popPK | Odabasi_2012 | irrelevant | 0 | 0 | The paper measures physicochemical partition coefficients (octanol-air) and atmospheric/soil exchange fluxes, which are not toxicokinetic parameters for the substance's disposition in a biological system. |
| popPK | Quansah_2016 | irrelevant | 0 | 0 | The paper is a cross-sectional epidemiological study reporting associations between pesticide exposure and respiratory symptoms, containing no toxicokinetic parameters for endosulfan_sulfate. |
| popPK | Roque_2022 | irrelevant | 0 | 0 | The paper reports static concentrations of endosulfan sulfate in owl tissues for biomonitoring but provides no toxicokinetic parameters (e.g., half-life, rate constants, or clearance). |
| popPK | Saha_2013 | irrelevant | 0 | 0 | The paper reports in vitro adsorption kinetics (batch adsorption onto organoclays) rather than in vivo toxicokinetic parameters (metabolism, elimination, distribution) in biological systems. |
| PGx | Seralathan_2014 | not_relevant | 0 | 0 | The paper focuses on bacterial bioremediation and does not report human pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of endosulfan sulfate. |
| popPK | Tang_2026 | irrelevant | 0 | 0 | The paper is an exposure biomonitoring study reporting static serum concentrations in a population, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for endosulfan sulfate. |
| popPK | Tiwari_2013 | irrelevant | 0 | 0 | The paper describes the abiotic/microbiological biodegradation of endosulfan in soil and water environments, not the toxicokinetics of endosulfan sulfate in a biological organism. |
| popPK | Vizuete_2018 | irrelevant | 0 | 0 | The paper reports tissue concentrations of endosulfan sulfate in wild birds, which is an environmental exposure/biomonitoring study and does not report kinetic parameters (e.g., half-life, clearance, rate constants). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bendosulfan_sulfate%5D&amp;body=Drug%3A%20endosulfan_sulfate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_endosulfan_sulfate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 08:44 UTC</sub>
