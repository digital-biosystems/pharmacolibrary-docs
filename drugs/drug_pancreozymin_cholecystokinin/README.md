<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V04C&quot;,&quot;href&quot;:&quot;atc/V04C.md&quot;},{&quot;label&quot;:&quot;pancreozymin (cholecystokinin)&quot;}]"></div>

# pancreozymin (cholecystokinin)

- **generic name:** pancreozymin (cholecystokinin)
- **ATC codes:** `V04CK02`
- **DrugBank:** [DB08862](https://go.drugbank.com/drugs/DB08862) · **PubChem:** none
- **groups:** approved, investigational, withdrawn

## About

Pancreozymin cholecystokinin is a diagnostic agent used to test pancreatic function. It is administered by intravenous injection from a powder for solution. The drug is listed as withdrawn.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27075779](https://www.wikidata.org/wiki/Q27075779), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span> | [Szalmay_2001_HCO3](drugs/drug_pancreozymin_cholecystokinin/pd_Szalmay_2001_HCO3.md) | HCO3- secretion ← cholecystokinin (CCK) · stimulation effect | — | Szalmay G et al., Bicarbonate and fluid secretion evoked…, The Journal of physiology 5… (2001) | [10.1111/j.1469-7793.2001.00795.x](https://doi.org/10.1111/j.1469-7793.2001.00795.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Taghizadeh_2022_IP1](drugs/drug_pancreozymin_cholecystokinin/pd_Taghizadeh_2022_IP1.md) | Inositol-1-phosphate (IP1) production (normalized to maximal CCK-8 response) ← cholecystokinin-8 (CCK-8) · direct Emax (saturable) effect | — | Taghizadeh MS et al., Discovery of the cyclotide caripe 11 as…, Scientific reports (2022) | [10.1038/s41598-022-13142-z](https://doi.org/10.1038/s41598-022-13142-z) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Taghizadeh_2022_IP1_2](drugs/drug_pancreozymin_cholecystokinin/pd_Taghizadeh_2022_IP1_2.md) | Inositol-1-phosphate (IP1) production, CCK-8 in combination with caripe 11 (10 µM) ← cholecystokinin-8 (CCK-8) · direct Emax (saturable) effect | — | Taghizadeh MS et al., Discovery of the cyclotide caripe 11 as…, Scientific reports (2022) | [10.1038/s41598-022-13142-z](https://doi.org/10.1038/s41598-022-13142-z) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span> | [Szalmay_2001_fluid_secretion](drugs/drug_pancreozymin_cholecystokinin/pd_Szalmay_2001_fluid_secretion.md) | fluid secretion ← cholecystokinin (CCK) · stimulation effect | — | Szalmay G et al., Bicarbonate and fluid secretion evoked…, The Journal of physiology 5… (2001) | [10.1111/j.1469-7793.2001.00795.x](https://doi.org/10.1111/j.1469-7793.2001.00795.x) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=pancreozymin_cholecystokinin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLCO2B1` inhibitor | DrugBank actor |
| metabolism | liver | `SLCO1B1` inhibitor/substrate, `SLCO1B3` substrate, `SLCO2B1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: CCKAR (target), CCKBR (target), EGF (unknown), MAPK3 (unknown), PRKCB (target), RAF1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 02:01 | 0:20 | 0/0/0 | 3/1/0 | 0/0/0 | 7,621/2,410 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 153 matched, 20 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chopin_1993 | irrelevant | 0 | 0 | The paper is a behavioral pharmacology study measuring anxiety-like responses in rats and mice, not a pharmacokinetic study reporting quantitative disposition parameters for pancreozymin_cholecystokinin. |
| PGx | Chopin_1993 | not_relevant | 0 | 0 | The paper describes drug-drug interactions (flumazenil blocking CCK effects) in wild-type animals and contains no information on pharmacogenomics (gene variants, genotypes, or phenotypes) affecting PK or PD parameters. |
| popPK | Hajishafiee_2021 | irrelevant | 0 | 0 | The study measures plasma CCK concentrations as a biomarker of appetite suppression in response to tryptophan, rather than dosing CCK to determine its pharmacokinetic parameters (CL, V, t1/2). |
| PGx | Hajishafiee_2021 | not_relevant | 0 | 0 | The paper studies the effects of L-tryptophan on energy intake and CCK levels, not the pharmacokinetics or pharmacodynamics of pancreozymin_cholecystokinin, and it does not report any gene-based variation. |
| popPK | Hirsh_1998 | irrelevant | 0 | 0 | The study investigates the mechanism of CCK-8 action on intestinal glucose absorption (SGLT1 transporter), not the pharmacokinetic disposition of CCK-8 itself. |
| PGx | Hirsh_1998 | not_relevant | 0 | 0 | The paper describes the physiological mechanism of action of Cholecystokinin (CCK-8) on SGLT1 transport but does not report any genetic variants or pharmacogenomic effects. |
| popPK | Holicky_2001 | irrelevant | 0 | 0 | The paper reports receptor binding and functional characterization (Ki, EC50) in cynomolgus monkeys, not population pharmacokinetic parameters (CL, V, etc.) for the drug pancreozymin_cholecystokinin. |
| PGx | Holicky_2001 | not_relevant | 0 | 0 | The paper is a structural biology study on CCK receptor cloning and distribution in monkeys; it does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Jiang_2015 | irrelevant | 0 | 0 | The paper is a bioassay (contractility) study characterizing a novel CCK from a salamander, not a pharmacokinetic study with disposition parameters. |
| PGx | Jiang_2015 | not_relevant | 0 | 0 | The paper identifies and characterizes a novel cholecystokinin peptide in salamander skin; it does not report pharmacogenomic effects of human gene variants on the pharmacokinetics or pharmacodynamics of the drug pancreozymin/cholecystokinin. |
| popPK | Lin_1990 | irrelevant | 0 | 0 | The study is a pharmacological characterization of a CCK-A receptor agonist (A71378) and does not report pharmacokinetic parameters for pancreozymin/cholecystokinin. |
| PGx | Lin_1990 | not_relevant | 0 | 0 | The paper characterizes a CCK-A agonist in animal and cell models but does not report any pharmacogenomic effects of gene variants on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Liu_2008 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of muscle tension responses to CCK, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Liu_2008 | not_relevant | 0 | 0 | The paper describes pharmacological responses of esophageal fibers to CCK and gastrin in a non-genetic context, providing no data on how gene variants affect pharmacokinetics or pharmacodynamics. |
| popPK | Marti_2014 | irrelevant | 0 | 0 | The study measures serum cholecystokinin concentrations in steers to assess hormonal response to diet, not pharmacokinetic parameters (clearance, volume, half-life) of cholecystokinin as a dosed drug. |
| PGx | Marti_2014 | not_relevant | 0 | 0 | The paper is a nutritional study in cattle examining the effect of diet on CCK levels, not a pharmacogenomic study of the drug pancreozymin_cholecystokinin. |
| popPK | Maícas-Royo_2018 | irrelevant | 2 | 3 | CCK is only a diagnostic/probe stimulus; the PK model (clearance/diffusion half-lives, volumes) is for oxytocin in rats, and CCK's own half-life (230 s) is used merely as a firing-response time constant, not a disposition model of CCK. |
| popPK | Olli_2015 | irrelevant | 0 | 0 | This is a dietary fiber (polydextrose) satiety study; CCK is only a measured endogenous hormone response, with no PK disposition parameters for cholecystokinin. |
| popPK | Poirier_2008 | irrelevant | 1 | 1 | The paper is an in vitro mechanistic transport study using cholecystokinin octapeptide deltorphin II as a model substrate, not a pharmacokinetic study of pancreozymin_cholecystokinin disposition. |
| PGx | Poirier_2008 | not_relevant | 0 | 0 | The paper focuses on optimizing in vitro transport kinetic models for various substrates (including cholecystokinin octapeptide) but does not report any pharmacogenomic effects (gene variants) on these parameters. |
| popPK | Prinz_1993 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of histamine release from rat ECL cells and does not report population pharmacokinetic parameters for pancreozymin/cholecystokinin. |
| PGx | Prinz_1993 | not_relevant | 0 | 0 | The paper investigates physiological histamine release from ECL cells stimulated by gastrin and CCK, but does not report any pharmacogenomic effects (gene variants/genotypes) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Qian_1993 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of receptor signaling (pepsinogen release and phospholipase C) in guinea pig chief cells, reporting no pharmacokinetic parameters for cholecystokinin. |
| PGx | Qian_1993 | not_relevant | 0 | 0 | The paper describes receptor pharmacology and signaling pathways in isolated cells, reporting no effect of genetic variants on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Rex_1994 | irrelevant | 0 | 0 | The paper is a behavioral study of CCK agonists in rat anxiety models and does not report any quantitative pharmacokinetic disposition parameters (e.g., clearance, volume of distribution). |
| PGx | Rex_1994 | not_relevant | 0 | 0 | The paper examines behavioral responses to CCK analogs in rat models of anxiety and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Seimon_2010 | irrelevant | 0 | 0 | The paper is a pooled analysis of behavioral and motility outcomes where cholecystokinin (CCK) is measured as a physiological mediator/hormone to predict energy intake, not as a subject drug for pharmacokinetic parameter estimation (CL, V, etc.). |
| PGx | Seimon_2010 | not_relevant | 0 | 0 | The paper investigates physiological determinants of energy intake and does not report any gene variant, genotype, or pharmacogenomic effect on PK/PD parameters. |
| popPK | Stretton_1989 | irrelevant | 0 | 0 | The paper describes in-vitro pharmacological effects on airway smooth muscle (EC50, pA2) rather than systemic pharmacokinetic disposition parameters (CL, V, ka). |
| PGx | Stretton_1989 | not_relevant | 0 | 0 | The paper reports pharmacodynamic data for cholecystokinin-octapeptide but does not report any pharmacogenomic effects (gene variant/genotype) on these parameters. |
| popPK | Szalmay_2001 | irrelevant | 0 | 0 | The study investigates the pharmacological mechanism of bicarbonate and fluid secretion in isolated guinea-pig pancreatic ducts, not the systemic pharmacokinetic disposition (CL, V, etc.) of cholecystokinin. |
| PGx | Szalmay_2001 | not_relevant | 0 | 0 | The study is a basic pharmacological experiment investigating cholecystokinin's effect on guinea-pig pancreatic ducts and contains no data regarding human genetic variants or pharmacogenomic effects on PK/PD parameters. |
| popPK | Taghizadeh_2022 | irrelevant | 0 | 0 | In vitro pharmacodynamic study of cyclotide ligands at the CCK2 receptor; no PK disposition parameters for cholecystokinin are reported. |
| popPK | Veldscholte_2023 | irrelevant | 0 | 0 | CCK is measured only as an endogenous GI biomarker via ELISA in critically ill children; no pharmacokinetic disposition parameters for cholecystokinin are reported. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper investigates a bovine serum albumin-derived peptide (bSAPP) and its interaction with CCK signaling, but does not report pharmacokinetic parameters (CL, V, t1/2) for cholecystokinin/pancreozymin itself. |
| PGx | Zhang_2025 | not_relevant | 0 | 0 | The paper reports pharmacological effects of a peptide and mechanism of action (CCK1R dependence) in mice, but does not report a human pharmacogenomic effect (gene variant changing PK/PD) for pancreozymin_cholecystokinin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpancreozymin_cholecystokinin%5D&amp;body=Drug%3A%20pancreozymin_cholecystokinin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pancreozymin_cholecystokinin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
