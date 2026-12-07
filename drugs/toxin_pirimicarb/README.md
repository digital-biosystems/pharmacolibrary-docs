<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Pirimicarb&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Pirimicarb_Hoffmann2008_reference&quot;,&quot;label&quot;:&quot;Hoffmann_2008_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pirimicarb/Pirimicarb_Hoffmann2008_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Pirimicarb

- **generic name:** Pirimicarb
- **T3DB:** [T3D0995](http://www.t3db.ca/toxins/T3D0995) · **PubChem:** [CID 31645](https://pubchem.ncbi.nlm.nih.gov/compound/31645)

## About

Pirimicarb is a carbamate pesticide. Carbamate pesticides are derived from carbamic acid and kill insects in a similar fashion as organophosphate insecticides. They are widely used in homes, gardens and agriculture. …

- **Category:** Pesticide, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal
- **Sources and uses:** Pirimicarb is widely used as an insecticide or pesticide in homes, gardens and agricultural applications. It is a synthetic compound.
- **Mechanism of toxicity:** Pirimicarb is a cholinesterase or acetylcholinesterase (AChE) inhibitor. Carbamates form unstable complexes with chlolinesterases by carbamoylation of the active sites of the enzymes. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0995">T3DB T3D0995</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 23103-98-2 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:8248">ChEBI 8248</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| pirimicarb | parent | 238.291 | C11H18N4O2 | PubChem | [31645](https://pubchem.ncbi.nlm.nih.gov/compound/31645) | Hoffmann_2008 |

## Start here

> **Hoffmann_2008_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> adult male, n = 1. [Run it in the simulator](drugs/toxin_pirimicarb/Pirimicarb_Hoffmann2008_reference.md?tab=Simulation) · [record](drugs/toxin_pirimicarb/Pirimicarb_Hoffmann2008_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Hoffmann_2008_reference](drugs/toxin_pirimicarb/Pirimicarb_Hoffmann2008_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Hoffmann U et al., Acute poisoning by pirimicarb: clinical…, Clinical toxicology (Philad… (2008) | [10.1080/15563650701476961](https://doi.org/10.1080/15563650701476961) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Kasteel_2020_AChE](drugs/toxin_pirimicarb/pd_Kasteel_2020_AChE.md) | AChE activity ← pirimicarb · direct sigmoid Emax (Hill) effect | — | Kasteel EEJ et al., Acetylcholinesterase inhibition in elec…, Archives of toxicology (2020) | [10.1007/s00204-020-02927-8](https://doi.org/10.1007/s00204-020-02927-8) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Lowery_2006_mortality](drugs/toxin_pirimicarb/pd_Lowery_2006_mortality.md) | mortality ← pirimicarb · categorical (graded) response model | — | Lowery DT et al., Susceptibilities of apple aphid and spi…, Journal of economic entomol… (2006) | [10.1603/0022-0493-99.4.1369](https://doi.org/10.1603/0022-0493-99.4.1369) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 20:09 | 24:49 | 1/0/0 | 2/0/0 | 0/0/0 | 382,725/15,267 | einfracz / qwen3.8-27b | 32 | 5/24 | 32/0 | 0 |

## Coverage

- **PubMed hits:** 279 matched, 98 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hoffmann_2008.pdf` | Hoffmann U et al., Acute poisoning by pirimicarb: clinical…, Clinical toxicology (Philad… (2008) | popPK | 10 | [10.1080/15563650701476961](https://doi.org/10.1080/15563650701476961) | [18608305](https://pubmed.ncbi.nlm.nih.gov/18608305) | The paper reports a specific terminal half-life of 3.8 hours for pirimicarb in plasma derived from a one-compartment model in a human case study. |
| `Sams_2011.pdf` | Sams C et al., Human volunteer studies investigating t…, Toxicology letters (2011) | popPK | 8 | [10.1016/j.toxlet.2010.10.012](https://doi.org/10.1016/j.toxlet.2010.10.012) | [21035527](https://pubmed.ncbi.nlm.nih.gov/21035527) | The paper reports qualitative kinetic behavior (half-life, peak time) for pirimicarb in humans but provides no specific numeric parameter values in the text. |

<sub>queue written 2026-12-06 20:07 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahn_2016 | irrelevant | 0 | 0 | The paper discusses stereotactic radiosurgery planning workflows and contains no data or parameters for the substance pirimicarb. |
| popPK | Akram_2024 | irrelevant | 0 | 0 | The paper is an MRI engineering compatibility study involving a PET insert and contains no data related to pirimicarb or toxicokinetics. |
| popPK | Alrashood_2016 | irrelevant | 0 | 0 | The paper discusses carbamazepine, not pirimicarb, and contains no kinetic data for the target substance. |
| popPK | Bradshaw_2016 | irrelevant | 0 | 0 | The paper focuses on PET imaging quality for Zr-89 and F-18 phantoms and contains no data for pirimicarb. |
| popPK | Brown_1989 | irrelevant | 0 | 0 | The paper studies the biodistribution of indium-111-labeled monoclonal antibodies in cancer patients and does not mention pirimicarb. |
| popPK | Calandre_2016 | irrelevant | 0 | 0 | The paper reviews the clinical pharmacology of gabapentin, pregabalin, and mirogabalin, with no mention or data regarding pirimicarb. |
| popPK | Candioti_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Carrera_2024 | irrelevant | 0 | 0 | The paper is a clinical case-control study on thrombolytics (t-PA) for intraventricular hemorrhage and contains no data or mention of pirimicarb. |
| popPK | Chen_2015 | irrelevant | 0 | 0 | The paper presents a method for unmixing dynamic fluorescence images and uses ICG/Cy5.5 in simulations and phantoms, containing no kinetic data for pirimicarb. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper describes a magnetorheological millirobot for biomedical tasks and contains no toxicokinetic data for pirimicarb. |
| popPK | Chua_1993 | irrelevant | 0 | 0 | The paper describes a myocardial perfusion imaging protocol using Technetium-99m teboroxime and adenosine; it does not mention or report kinetic parameters for pirimicarb. |
| popPK | Cunningham_1989 | irrelevant | 0 | 0 | The paper describes an x-ray imaging system for arterial flow characterization and contains no data regarding pirimicarb or its toxicokinetics. |
| popPK | Detorakis_2021 | irrelevant | 0 | 0 | The paper describes imaging techniques for ophthalmic brachytherapy and does not contain any data regarding pirimicarb. |
| popPK | Elabasy_2026 | irrelevant | 0 | 0 | The paper investigates CSF flow dynamics in humans and contains no data or parameters for pirimicarb. |
| popPK | Front_1987 | irrelevant | 0 | 0 | The paper describes a SPECT imaging method for brain tumors and does not contain any kinetic data for pirimicarb. |
| popPK | Fukuchi_2017 | irrelevant | 0 | 0 | The paper describes a novel PET imaging system and does not report any kinetic parameters for pirimicarb. |
| popPK | Gonod_2025 | irrelevant | 0 | 0 | The paper concerns radiotherapy collision prediction software (MapRT) and contains no data regarding pirimicarb or any toxicokinetic parameters. |
| popPK | Han_2020 | irrelevant | 0 | 0 | The paper describes MRI/PET attenuation correction methods in humans and does not contain any toxicokinetic parameters for pirimicarb. |
| popPK | Hasabnis_2026 | irrelevant | 0 | 0 | The paper investigates PEGylated macromolecules and does not contain any data or parameters for pirimicarb. |
| popPK | Iosilevsky_1989 | irrelevant | 0 | 0 | The paper discusses SPECT techniques for radiation dose calculation in humans using radiopharmaceuticals (99mTc, 57Co, 195mPt) and does not report any kinetic parameters for pirimicarb. |
| popPK | Jones_2014 | irrelevant | 0 | 0 | The paper reports background exposure levels of pirimicarb metabolites in a population study but does not provide any quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Järvelä_2025 | irrelevant | 0 | 0 | The paper investigates brain fluid dynamics and pulsations in narcolepsy patients and does not contain any data or parameters for the substance pirimicarb. |
| popPK | Kasteel_2020 | irrelevant | 1 | 2 | The paper reports toxicodynamic (TD) parameters (AChE inhibition IC50/IC20), not toxicokinetic (TK) parameters, for pirimicarb. |
| popPK | Khalidov_2007 | irrelevant | 0 | 0 | The paper describes a magnetic resonance spectroscopic imaging reconstruction algorithm (BSLIM) and contains no data on pirimicarb or its toxicokinetics. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | The paper studies MRI-based glymphatic water exchange in humans and does not involve pirimicarb or any toxicokinetic parameters for it. |
| popPK | Knight_2019 | irrelevant | 0 | 0 | The paper describes a phantom study for DCE-MRI pharmacokinetic modeling methodology and contains no data for pirimicarb. |
| popPK | Komlosh_2019 | irrelevant | 0 | 0 | The paper describes an MRI phantom for studying brain fluid transport and does not contain any kinetic data for pirimicarb. |
| popPK | Komoroski_1993 | irrelevant | 0 | 0 | The paper studies lithium pharmacokinetics in humans and does not contain any data for pirimicarb. |
| popPK | Kotasidis_2014 | irrelevant | 0 | 0 | The paper describes a simulation phantom for PET imaging using tracers like [18F]FDG and [15O]H2O, and contains no data or parameters for pirimicarb. |
| popPK | Kracíková_2023 | irrelevant | 0 | 0 | The paper focuses on the synthesis and MR properties of phosphorus-containing polymers and does not report any toxicokinetic parameters for pirimicarb. |
| popPK | Kraff_2025 | irrelevant | 0 | 0 | The paper focuses on MRI quality assurance and does not contain any data or mention of pirimicarb. |
| popPK | Kwiatkowski_2024 | irrelevant | 0 | 0 | The paper studies silicon-29 nanoparticles in mice and does not involve pirimicarb. |
| popPK | Kästner_2025 | irrelevant | 0 | 0 | The paper investigates gamma camera imaging characteristics of Lead-203 and Lead-212 for nuclear medicine and does not mention or report any toxicokinetic parameters for the substance pirimicarb. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper describes a digital breast phantom for iodinated contrast imaging and contains no data on pirimicarb. |
| popPK | Lowery_2006 | irrelevant | 0 | 0 | The paper reports insecticide susceptibility (LC50) in aphids, which is toxicodynamic/efficacy data, not toxicokinetic parameters for pirimicarb. |
| popPK | Lyu_2026 | irrelevant | 0 | 0 | The paper describes a mechanical device for airway mucus clearance and contains no toxicokinetic parameters or data for pirimicarb. |
| popPK | Maroy_2008 | irrelevant | 0 | 0 | The paper describes a segmentation method for rodent PET images using simulations and does not report kinetic parameters for the substance pirimicarb. |
| popPK | Matsumae_1987 | irrelevant | 0 | 0 | The paper discusses cerebrospinal fluid shunt flow rates in patients and contains no data, parameters, or mention of pirimicarb. |
| popPK | Mekawy_2019 | irrelevant | 0 | 0 | The paper reports on a magneto-fluorescent nano-probe for monitoring apoptosis and contains no data, parameters, or mention of pirimicarb. |
| popPK | Messner_2024 | irrelevant | 0 | 0 | The paper focuses on x-ray imaging calibration and artifacts, containing no data on pirimicarb or any toxicokinetic parameters. |
| popPK | Mostafa_2019 | irrelevant | 0 | 0 | The paper concerns the pharmacokinetics of 99mTc-labeled monoclonal antibodies in humans and contains no data for pirimicarb. |
| popPK | Nozka_2026 | irrelevant | 0 | 0 | The paper focuses on the synthesis and performance of magnetic nanoparticle imaging tracers and contains no kinetic data for pirimicarb. |
| popPK | Oriuchi_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for a radiolabeled antibody (211At-CXCR4 mAb) in mice, not for the pesticide pirimicarb. |
| popPK | Padilla_2008 | irrelevant | 0 | 0 | The paper describes a computational anatomic phantom for radiation dosimetry in dogs and does not report any toxicokinetic parameters for pirimicarb. |
| popPK | Palmer_2001 | irrelevant | 0 | 0 | The paper concerns ventilation/perfusion scintigraphy using Technetium-99m tracers and does not report toxicokinetic parameters for pirimicarb. |
| popPK | Pan_2025 | irrelevant | 0 | 0 | The paper focuses on image separation methods for PET tracers [18F]FDG and [11C]MET, with no mention of pirimicarb. |
| popPK | Pandayil_2025 | irrelevant | 0 | 0 | The paper concerns the optical properties of bioresorbable fibers for monitoring photosensitizers (verteporfin) in phantoms and does not contain toxicokinetic data for pirimicarb. |
| popPK | Pawelec_2024 | irrelevant | 0 | 0 | The paper studies the degradation of polymer scaffolds (PCL, PLGA) in mice and does not mention or report any kinetic parameters for the substance pirimicarb. |
| popPK | Powers_1988 | irrelevant | 0 | 0 | The paper focuses on radiation dose estimates for oxygen-15 radiopharmaceuticals (H2(15)O, C15O, O15O) and contains no data regarding pirimicarb. |
| popPK | Pressler_1980 | irrelevant | 0 | 0 | The paper discusses renal clearance corrections for radiotracers (131I and 99mTc) in human patients and contains no mention of pirimicarb. |
| popPK | Pugliese_2004 | irrelevant | 0 | 0 | The paper evaluates pesticide residue reduction in nectarines via washing treatments and does not report any toxicokinetic parameters (half-life, clearance, partition coefficients in biological tissues, etc.) for pirimicarb in animals or humans. |
| popPK | Qiu_2020 | irrelevant | 0 | 0 | The study investigates indocyanine green (ICG) pharmacokinetics in rabbits, with no mention of pirimicarb or its kinetic parameters. |
| popPK | Rivera-Rivera_2020 | irrelevant | 0 | 0 | The paper investigates intracranial vascular flow oscillations in Alzheimer's disease patients using 4D flow MRI and does not mention or measure pirimicarb. |
| popPK | Robertson_2017 | irrelevant | 0 | 0 | The paper focuses on SPECT imaging feasibility for the Actinium-225 decay chain and does not report any toxicokinetic parameters for pirimicarb. |
| popPK | Sams_2011 | relevant | 8 | 0 | The paper reports qualitative kinetic behavior (half-life, peak time) for pirimicarb in humans but provides no specific numeric parameter values in the text. |
| popPK | Sengupta_2024 | irrelevant | 0 | 0 | The paper studies electron out-of-field scatter from linear accelerators and contains no data or mention of pirimicarb. |
| popPK | Sheinfeld_2012 | irrelevant | 0 | 0 | The paper describes a photoacoustic thermal diffusion flowmetry technique using blood phantoms and contains no data regarding the toxicokinetics of pirimicarb. |
| popPK | Shen_1994 | irrelevant | 0 | 0 | The paper discusses quantitative imaging of Yttrium-90 for radioimmunotherapy and contains no data regarding pirimicarb. |
| popPK | Shih_2026 | irrelevant | 0 | 0 | The paper discusses coronary artery calcium scoring via CT imaging and contains no data on the substance pirimicarb. |
| popPK | Storås_2026 | irrelevant | 0 | 0 | The paper studies gadobutrol (an MRI contrast agent) and protein clearance in human CSF, and does not mention or measure the toxicokinetics of pirimicarb. |
| popPK | Tabib_2022 | irrelevant | 0 | 0 | The paper reports on benchtop evaluation of kidney stone lithotrites and contains no data regarding pirimicarb or any toxicokinetic parameters. |
| popPK | Tiwari_2025 | irrelevant | 0 | 0 | The paper investigates dosimetry for radiopharmaceuticals (18F-FDG, 68Ga) and contains no data on pirimicarb. |
| popPK | Tong_2011 | irrelevant | 0 | 0 | The paper describes a general image reconstruction methodology for PET and does not report any specific toxicokinetic parameters for pirimicarb. |
| popPK | Tsang_2025 | irrelevant | 0 | 0 | The paper investigates LvP-chla, a chlorophyll-binding protein contrast agent, and does not contain any data or parameters for pirimicarb. |
| popPK | Töger_2022 | irrelevant | 0 | 0 | The paper focuses on MRI imaging of cerebrospinal fluid flow and does not contain any data regarding the toxicokinetics of pirimicarb. |
| popPK | Van_2024 | irrelevant | 0 | 0 | The paper investigates focused ultrasound-induced acoustic streaming in porous phantoms using toluidine blue O as a tracer and does not contain any toxicokinetic data for pirimicarb. |
| popPK | Vera_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper concerns the pharmacokinetics of MRI contrast agents for carotid imaging and does not involve pirimicarb. |
| PGx | Xu_2014 | not_relevant | 0 | 0 | The paper investigates mitochondrial mutations associated with essential hypertension, with no data on pirimicarb pharmacokinetics or pharmacodynamics. |
| popPK | Yazdani_2026 | irrelevant | 0 | 0 | The paper reports dosimetry and kinetic parameters for the radiopharmaceutical Radium-223, not for the pesticide pirimicarb. |
| popPK | Yip_2024 | irrelevant | 0 | 0 | The paper is a medical physics study on dosimetry for a linear accelerator and does not involve pirimicarb or any toxicokinetic parameters. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for indocyanine green (ICG), not pirimicarb. |
| popPK | Zimphango_2024 | irrelevant | 0 | 0 | The paper studies the diffusion of gadolinium-DTPA in agarose gel phantoms and does not contain any data or parameters for pirimicarb. |
| popPK | de_2016 | irrelevant | 0 | 0 | The paper focuses on 213Bi imaging in mice and contains no data or mention of the substance pirimicarb. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpirimicarb%5D&amp;body=Drug%3A%20pirimicarb%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_pirimicarb%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 20:07 UTC</sub>
