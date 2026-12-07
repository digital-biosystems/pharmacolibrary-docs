<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Industrial and workplace toxins&quot;,&quot;href&quot;:&quot;toxins/IND.md&quot;},{&quot;label&quot;:&quot;Cobalt-60&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cobalt60_CORBUS1957_reference&quot;,&quot;label&quot;:&quot;CORBUS_1957_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cobalt_60/Cobalt60_CORBUS1957_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Cobalt-60

- **generic name:** Cobalt-60
- **T3DB:** [T3D4973](http://www.t3db.ca/toxins/T3D4973) · **PubChem:** [CID 61492](https://pubchem.ncbi.nlm.nih.gov/compound/61492)

## About

Cobalt-60, <sup>60</sup>Co, is a synthetic radioactive isotope of cobalt with a half-life of 5.2714 years. It is produced artificially by neutron activation of the isotope <sup>59</sup>Co. <sup>60</sup>Co decays by beta decay to the stable isotope nickel-60 (<sup>60</sup>Ni). Cobalt is a metallic element with the atomic number 27. …

- **Category:** Industrial/Workplace Toxin, Synthetic Toxin
- **Route of exposure:** inhalational, oral, dermal, radiation
- **Sources and uses:** Radioactive cobalt is used for commercial and medical purposes, such as for sterilizing medical equipment and consumer products, radiation therapy for treating cancer patients, manufacturing plastics, and irradiating food.
- **Mechanism of toxicity:** Cobalt is believed to exhibit its toxicity through a oxidant-based and free radical-based processes. It produces oxygen radicals and may be oxidized to ionic cobalt, causing increased lipid peroxidation, DNA damage, and inducing certain enzymes that lead to cell apoptosis. …
- **Health effects:** Exposure to high amount of cobalt can cause heart, lung, kidney, and liver damage. Skin contact is known to result in contact dermatitus. …
- **Carcinogenicity:** Internalized radionuclides that emit β particles are carcinogenic to humans (Group 1). …
- **Minimal risk levels (ATSDR):** Chronic Inhalation: 0.0001 mg/m3
Intermediate Oral: 0.01 mg/kg/day
Acute Radiation: 4 mSv 
Chronic Radiation: 1 mSv/yr
- **Acute toxicity:** LD50: 503 mg/kg (Oral, Rat) LD50: 25 mg/kg (Intravenous, Rabbit)
- **Treatment:** Treatment of cobalt poisoning is symptomatic.
- **Detected in:** blood, cerebrospinal fluid, saliva, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4973">T3DB T3D4973</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 10198-40-0</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| Cobalt-60 (cobalt_60) | parent | 58.933 | Co | PubChem | [61492](https://pubchem.ncbi.nlm.nih.gov/compound/61492) | CORBUS_1957 |

## Start here

> **CORBUS_1957_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> Normal subjects and patients with chronic myelogenous leukemia. [Run it in the simulator](drugs/toxin_cobalt_60/Cobalt60_CORBUS1957_reference.md?tab=Simulation) · [record](drugs/toxin_cobalt_60/Cobalt60_CORBUS1957_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [CORBUS_1957_reference](drugs/toxin_cobalt_60/Cobalt60_CORBUS1957_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | CORBUS HF et al., The plasma disappearance, excretion, an…, The Journal of clinical inv… (1957) | [10.1172/JCI103404](https://doi.org/10.1172/JCI103404) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Li_2022_miRNA](drugs/toxin_cobalt_60/pd_Li_2022_miRNA.md) | miRNA expression biomarker turnover ← Cobalt-60 gamma rays | — | Li JJ et al., Changes in patient peripheral blood cel…, Annals of translational med… (2022) | [10.21037/atm-22-3411](https://doi.org/10.21037/atm-22-3411) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-19 21:28 | 11:29 | 1/0/0 | 1/0/0 | 0/0/0 | 207,175/8,904 | einfracz / qwen3.8-flash-next | 14 | 1/4 | 14/0 | 0 |

## Coverage

- **PubMed hits:** 96 matched, 61 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abtahi_2021 | irrelevant | 1 | 10 | The paper is a clinical comparison of brachytherapy sources (Co-60 vs Ir-192) for cancer treatment, reporting survival outcomes rather than any toxicokinetic parameters for cobalt. |
| PGx | Aghamiri_2019 | not_relevant | 0 | 0 | The study investigates the radiosensitizing effect of silver nanoparticles on breast cancer cells using cobalt-60 irradiation, but does not assess cobalt-60 as a systemic drug with pharmacokinetic parameters or evaluate any gene variant effects on drug disposition or action. |
| PGx | Amri-Tiliouine_2018 | not_relevant | 0 | 0 | The paper discusses plant mutation breeding using Cobalt-60 gamma rays in chickpeas, not human pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Bingham_2000 | irrelevant | 0 | 0 | The paper studies zinc-65 as an Auger emitter and cobalt-60 is only mentioned as the source of gamma irradiation in the title/methods, not as the substance with kinetic parameters. |
| popPK | Chao_1995 | irrelevant | 0 | 0 | Cobalt-60 is merely the source of irradiation (radiotherapy model), not the substance being studied for toxicokinetics, and no kinetic parameters are reported. |
| popPK | Crozet_2022 | irrelevant | 0 | 0 | The paper describes a methodology for interlaboratory comparisons and measurement uncertainty using Cobalt-60 as an analytical standard, reporting no toxicokinetic parameters. |
| popPK | Cuttler_2018 | irrelevant | 0 | 0 | The paper reports a dose-rate threshold for life span reduction in dogs, which is a biological endpoint/outcome, not a toxicokinetic parameter (such as half-life, clearance, or partition coefficient) for Cobalt-60. |
| popPK | Evseeva_2012 | irrelevant | 0 | 0 | The paper reports environmental activity concentrations in soil, not toxicokinetic parameters in biological subjects. |
| popPK | Ghosh_2009 | irrelevant | 0 | 0 | The paper studies a radioprotectant (GT3) using cobalt-60 only as a radiation source, with no toxicokinetic parameters for cobalt reported. |
| popPK | Gupton_1972 | irrelevant | 0 | 0 | no_text gate: only 42 chars of text extracted (&lt; 400) |
| popPK | Hosseinimehr_2001 | irrelevant | 0 | 0 | The paper uses Cobalt-60 only as a radiation source for irradiating mice, not as a substance being studied for toxicokinetic parameters. |
| popPK | Hosseinimehr_2002 | irrelevant | 0 | 0 | Cobalt-60 is used only as a radiation source for gamma irradiation, not as the substance undergoing toxicokinetic assessment. |
| popPK | Jackson_2003 | irrelevant | 0 | 0 | The paper describes radiotherapy clinical practices and uses Cobalt-60 solely as a source of radiation (machine energy), reporting no toxicokinetic parameters or biological disposition data for the substance. |
| popPK | Jacobson_1977 | irrelevant | 1 | 0 | Cobalt-60 is used only as a comparator radiation source to determine Relative Biological Effectiveness, with no toxicokinetic parameters reported. |
| popPK | Kumar_2022 | irrelevant | 0 | 0 | The paper evaluates a thrombopoietin mimetic drug (JNJ-26366821) for radiation injury; cobalt-60 is mentioned only as the radiation source, not as a substance with toxicokinetic parameters. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper describes the use of cobalt-60 gamma radiation as a sterilization method for corneal grafts, not the toxicokinetics of cobalt-60 in organisms. |
| popPK | Mihailescu_2025 | irrelevant | 0 | 0 | The paper concerns the calibration of surface contamination monitors for Co-60 and other isotopes, containing no toxicokinetic parameters. |
| popPK | Rotti_2023 | irrelevant | 0 | 0 | The paper focuses on the synthesis and characterization of MgO nanoparticles, with Cobalt-60 used solely as a source of gamma radiation for thermoluminescence dosimetry studies, not as a subject of toxicokinetic analysis. |
| PGx | Sahni_2026 | not_relevant | 0 | 0 | The paper uses Cobalt-60 as a radiation source for plant mutagenesis and does not report pharmacokinetic or pharmacodynamic data for humans or animals. |
| popPK | Satyamitra_2012 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of the radioprotectant δ-tocotrienol, using Cobalt-60 only as the source of gamma irradiation. |
| popPK | Scalliet_1989 | irrelevant | 1 | 10 | The paper reports radiobiological recovery kinetics (sublethal damage) after exposure to cobalt-60 gamma rays, but does not report toxicokinetic parameters (absorption, distribution, metabolism, excretion) for the cobalt-60 substance itself. |
| popPK | Seagren_1985 | irrelevant | 0 | 0 | The paper is a clinical study on radiation therapy technique, where cobalt-60 is used only as an external radiation source, not as a substance undergoing toxicokinetic processing; no kinetic parameters are reported. |
| popPK | Singh_2016 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for gamma-tocotrienol (GT3), not cobalt-60; cobalt-60 is used solely as the radiation source. |
| popPK | Vieras_1983 | irrelevant | 0 | 0 | Cobalt-60 is used only as a source of gamma irradiation, not as a subject for toxicokinetic parameter extraction. |
| popPK | Wong_2020 | irrelevant | 0 | 0 | Cobalt-60 is used only as a radiation source, with no kinetic parameters reported for the substance itself. |
| popPK | Yamaguchi_1975 | irrelevant | 0 | 0 | The paper focuses on MIRD absorbed fraction transformation methods for dosimetry, using Cobalt-60 only as an analytical source for radiation physics validation, with no kinetic parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcobalt_60%5D&amp;body=Drug%3A%20cobalt_60%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cobalt_60%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-19 21:26 UTC</sub>
