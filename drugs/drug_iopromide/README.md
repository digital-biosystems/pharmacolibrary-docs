<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V08A&quot;,&quot;href&quot;:&quot;atc/V08A.md&quot;},{&quot;label&quot;:&quot;iopromide&quot;}]"></div>

# iopromide

- **generic name:** iopromide
- **ATC codes:** `V08AB05`
- **DrugBank:** [DB09156](https://go.drugbank.com/drugs/DB09156) · **PubChem:** [CID 3736](https://pubchem.ncbi.nlm.nih.gov/compound/3736)
- **molar mass:** 791.1119 g/mol (C18H24I3N3O8) — DrugBank
- **groups:** approved

## About

Iopromide is a low osmolar, iodinated contrast medium used for X-ray imaging. It is given by intravenous, intravascular, or intra-arterial injection. It is approved for use and marketed in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q4202805](https://www.wikidata.org/wiki/Q4202805), [Wikipedia](https://en.wikipedia.org/wiki/Iopromide?oldid=1365017389) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| iopromide | parent | 791.112 | C18H24I3N3O8 | DrugBank | [3736](https://pubchem.ncbi.nlm.nih.gov/compound/3736) | Hackstein_2002, Kugoev_1999 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Kugoev_1999_reference](drugs/drug_iopromide/Iopromide_Kugoev1999_reference.md) | — | 1-compartment (no model) | 1 | Kugoev AI et al., Pharmacokinetics and tolerability of io…, Investigative radiology (1999) | [10.1097/00004424-199911000-00005](https://doi.org/10.1097/00004424-199911000-00005) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Hackstein_2002_reference](drugs/drug_iopromide/Iopromide_Hackstein2002_reference.md) | — | 1-compartment (no model) | 3 | Hackstein N et al., Lopromide one-sample clearance as a mea…, Clinical physiology and fun… (2002) | [10.1046/j.1365-2281.2002.00394.x](https://doi.org/10.1046/j.1365-2281.2002.00394.x) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=iopromide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | brain | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 01:46 | 0:03 | 1/1/0 | 0/0/0 | 0/0/0 | 3,882/147 | einfracz / qwen3.8-27b | 5 | 0/0 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 33 matched, 33 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ajami_2010 | irrelevant | 0 | 0 | The study is a clinical safety assessment of contrast-induced nephropathy and does not report pharmacokinetic parameters (clearance, volume, etc.) for iopromide. |
| PGx | Ajami_2010 | not_relevant | 0 | 0 | The study investigates the incidence of nephropathy related to dosage and cyanosis, not the impact of gene variants/genotypes on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Buszman_2013 | irrelevant | 0 | 0 | The study focuses on paclitaxel tissue uptake and vascular healing in a porcine model, where iopromide serves only as an excipient/coating vehicle rather than the subject drug for PK analysis. |
| PGx | Buszman_2013 | not_relevant | 0 | 0 | The paper investigates the tissue uptake of paclitaxel from different balloon coatings in a porcine model and does not report any pharmacogenomic effects on iopromide pharmacokinetics or pharmacodynamics. |
| popPK | Cai_2018 | irrelevant | 0 | 0 | The study is a diagnostic imaging optimization trial for CT angiography that uses iopromide only as a contrast agent and does not report any pharmacokinetic parameters (clearance, volume, half-life, etc.). |
| PGx | Cai_2018 | not_relevant | 0 | 0 | The paper reports a radiological technique optimization study (low-dose CT) with no analysis of genetic variants or pharmacogenomic effects on iopromide pharmacokinetics or pharmacodynamics. |
| popPK | Dembinski_2000 | irrelevant | 0 | 0 | The study assesses thyroid function changes rather than pharmacokinetic disposition parameters (CL, V, t1/2). |
| PGx | Dembinski_2000 | not_relevant | 0 | 0 | The paper reports thyroid function outcomes in infants after iopromide administration but does not investigate any gene variants or genetic polymorphisms affecting pharmacokinetics or pharmacodynamics. |
| popPK | Dominik_1989 | irrelevant | 1 | 0 | The study evaluates urographic image quality based on dosage and does not report any pharmacokinetic parameters (clearance, volume, half-life, etc.) for iopromide. |
| PGx | Dominik_1989 | not_relevant | 0 | 0 | The paper investigates dosage optimization for image quality but contains no data on genetic variants or pharmacogenomics. |
| popPK | Druy_1994 | irrelevant | 0 | 0 | This is a clinical efficacy and safety study for angiography that does not report pharmacokinetic parameters. |
| PGx | Druy_1994 | not_relevant | 0 | 0 | The study is a clinical trial comparing iopromide with other contrast agents and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Ehritt-Braun_1994 | irrelevant | 0 | 0 | The study is a clinical trial evaluating CT image quality and contrast dosing optimization, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for iopromide. |
| PGx | Ehritt-Braun_1994 | not_relevant | 0 | 0 | The study evaluates CT acquisition techniques and contrast medium volumes without examining genetic variants or pharmacogenomic effects. |
| popPK | Gaspari_1995 | irrelevant | 0 | 0 | The study focuses on iohexol clearance as a measure of GFR, and iopromide is only mentioned as a comparator in a subgroup analysis without reported PK parameter values. |
| PGx | Gaspari_1995 | not_relevant | 0 | 0 | The paper validates iohexol clearance for GFR measurement and compares it to inulin and iopromide, but does not investigate any pharmacogenomic effects (gene variants) on the PK or PD of iopromide. |
| PGx | Hackstein_2002 | not_relevant | 0 | 0 | The paper describes population pharmacokinetics of iopromide for GFR estimation but does not investigate any gene variants, genotypes, or pharmacogenomic effects. |
| popPK | Jost_2011 | irrelevant | 0 | 0 | The study measures magnetic resonance imaging diffusion coefficients and kidney iodine concentration rather than pharmacokinetic parameters like clearance or volume of distribution. |
| PGx | Jost_2011 | not_relevant | 0 | 0 | The paper investigates the effect of contrast agent viscosity on renal water diffusion in rats and contains no information about gene variants or pharmacogenomics. |
| popPK | Jost_2013 | irrelevant | 2 | 3 | Iopromide is used as a diagnostic contrast agent for tumor perfusion imaging (reporting Ktrans and AUC from image analysis), not as the subject of a pharmacokinetic disposition study (CL, V, etc.). |
| PGx | Jost_2013 | not_relevant | 0 | 0 | The paper is an animal study comparing contrast agents for tumor imaging; it does not report any pharmacogenomic effect on the PK/PD of iopromide. |
| popPK | Kelsch_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and efficacy of paclitaxel-coated balloon catheters, where iopromide is merely a component of the delivery matrix and not the subject drug. |
| PGx | Kelsch_2011 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics and efficacy of paclitaxel-coated balloons in a porcine model and does not report any pharmacogenomic effects on iopromide or other drugs. |
| popPK | Krause_2003 | irrelevant | 0 | 0 | The study investigates the effect of additives on imaging quality in rabbits and dogs, not the quantitative pharmacokinetic parameters (CL, V, etc.) of iopromide itself. |
| PGx | Krause_2003 | not_relevant | 0 | 0 | The study focuses on the effect of additives on image quality and elimination in animal models, reporting no information on human genetic variants or pharmacogenomics. |
| popPK | Kufner_2022 | irrelevant | 0 | 0 | Iopromide is used only as an excipient in a comparator drug-eluting balloon, and no pharmacokinetic parameters are reported. |
| PGx | Kufner_2022 | not_relevant | 0 | 0 | The paper compares two interventional cardiac devices (paclitaxel-coated balloons) and does not investigate pharmacogenomic effects on the PK or PD of iopromide. |
| PGx | Kugoev_1999 | not_relevant | 0 | 10 | The study reports standard pharmacokinetics and tolerability but does not assess or report any pharmacogenomic effects of gene variants on iopromide parameters. |
| popPK | Lamby_2017 | irrelevant | 0 | 0 | The paper focuses on the hemodynamic effects of ultrasound microbubbles (SonoVue) on kidney oxygen tension, not the pharmacokinetics of iopromide. |
| PGx | Lamby_2017 | not_relevant | 0 | 0 | The paper investigates ultrasound microbubbles and renal oxygen tension, with no mention of iopromide or pharmacogenomics. |
| popPK | Lenhard_2013 | irrelevant | 0 | 0 | The study measures contrast agent kinetics in rats for diagnostic safety purposes and does not report quantitative population-pharmacokinetic parameters (CL, V, etc.) for iopromide. |
| PGx | Lenhard_2013 | not_relevant | 0 | 0 | The study compares the renal kinetics and oxygenation of different contrast agents in rats but does not investigate the effect of gene variants or genotypes on these parameters. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The study describes the physical stability (foam half-life) of a mixture for sclerotherapy, not the pharmacokinetic disposition parameters of iopromide in a biological system. |
| PGx | Li_2015 | not_relevant | 0 | 0 | The paper describes the physical stability and radiographic properties of a foam mixture for venous malformations and contains no pharmacogenomic data or PK/PD analysis of iopromide in humans. |
| popPK | Miklos_2018 | irrelevant | 0 | 0 | The study investigates the abiotic degradation kinetics (UV/H2O2 removal) of iopromide in wastewater, not its pharmacokinetic disposition (CL, V, etc.) in a biological system. |
| PGx | Miklos_2018 | not_relevant | 0 | 0 | The paper studies the environmental degradation of iopromide via UV/H2O2 treatment and contains no information regarding pharmacogenomics, genetics, or in vivo PK/PD parameters. |
| popPK | Pan_2016 | irrelevant | 0 | 0 | The study is a clinical imaging feasibility trial evaluating CCTA protocol parameters and image quality, not a pharmacokinetic study reporting disposition parameters for iopromide. |
| PGx | Pan_2016 | not_relevant | 0 | 0 | The study evaluates the feasibility of a low-contrast/low-voltage CT protocol in obese patients and does not investigate pharmacogenomic influences on PK or PD. |
| popPK | Putschew_2007 | irrelevant | 0 | 0 | The study is a mechanistic environmental chemistry investigation (ozonation and deiodination kinetics in water/urine), not a pharmacokinetic study in a biological species. |
| PGx | Putschew_2007 | not_relevant | 0 | 0 | The paper focuses on the environmental degradation of iopromide using ozonation and zero-valent iron, not on human pharmacogenomics or PK/PD parameters. |
| popPK | Rosengarten_2003 | irrelevant | 0 | 0 | The study investigates hemodynamic effects on cerebral blood flow regulation, not the pharmacokinetic disposition parameters (CL, V, ka) of iopromide. |
| PGx | Rosengarten_2003 | not_relevant | 0 | 0 | The study investigates hemodynamic effects of contrast media on cerebral blood flow regulation but does not report any pharmacogenomic analysis or association with genetic variants. |
| popPK | Saphier_2010 | irrelevant | 0 | 0 | Iopromide is used solely as an X-ray contrast agent to visualize dosage forms, with no pharmacokinetic parameters reported. |
| PGx | Saphier_2010 | not_relevant | 0 | 0 | The study investigates gastrointestinal transit and gastric emptying of solid dosage forms in rats and does not report any pharmacogenomic effects on the PK or PD parameters of iopromide. |
| popPK | Schulze_1989 | irrelevant | 0 | 0 | The study is an in vitro chemotoxicity assay of contrast media, not a pharmacokinetic study, and provides no disposition parameters for iopromide. |
| PGx | Schulze_1989 | not_relevant | 0 | 0 | The paper describes in vitro chemotoxicity assays of contrast media on fibrin clot formation and does not report any pharmacogenomic effects (gene variants) on the pharmacokinetics or pharmacodynamics of iopromide in humans. |
| popPK | Sendeski_2010 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study measuring vascular constriction in isolated rat vasa recta, not a pharmacokinetic study reporting disposition parameters for iopromide. |
| PGx | Sendeski_2010 | not_relevant | 0 | 0 | The paper describes an in vitro vascular study comparing different contrast agents and does not involve gene variants or pharmacogenomics. |
| popPK | Zhang_2013 | irrelevant | 0 | 0 | Iopromide is used only as a probe pollutant to evaluate the efficiency of a chemical oxidation process, not for the determination of pharmacokinetic parameters in a biological system. |
| PGx | Zhang_2013 | not_relevant | 0 | 0 | The paper focuses on environmental chemistry and the degradation of iopromide using radicals, not human pharmacogenomics. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The study is an environmental engineering investigation of wastewater treatment in a biofilter reactor and does not report pharmacokinetic parameters for iopromide in humans or animals. |
| PGx | Zhang_2019 | not_relevant | 0 | 0 | The paper investigates environmental bioreactor degradation of pharmaceuticals, not pharmacogenomics or human PK/PD parameters. |
| popPK | de_1994 | irrelevant | 0 | 0 | The paper is a clinical safety/tolerance study comparing side effects and does not report pharmacokinetic parameters like clearance or volume. |
| PGx | de_1994 | not_relevant | 0 | 0 | The paper compares safety profiles of two contrast agents in a general population and does not investigate any genetic variants or pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Biopromide%5D&amp;body=Drug%3A%20iopromide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_iopromide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 01:43 UTC</sub>
