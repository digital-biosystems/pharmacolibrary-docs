<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;N-Heptane&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;NHeptane_Rossbach2018_reference&quot;,&quot;label&quot;:&quot;Rossbach_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_n_heptane/NHeptane_Rossbach2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# N-Heptane

- **generic name:** N-Heptane
- **T3DB:** [T3D3431](http://www.t3db.ca/toxins/T3D3431) · **PubChem:** [CID 8900](https://pubchem.ncbi.nlm.nih.gov/compound/8900)

## About

N-Heptane is found in cardamom. Heptane is an alkane hydrocarbon with the chemical formula CH38CH3. Heptane has 9 isomers, or 11 if enantiomers are counted. (Wikipedia) N-Heptane belongs to the family of Acyclic Alkanes. …

- **Category:** Household Toxin, Industrial/Workplace Toxin, Food Toxin, Natural Toxin, Plant Toxin
- **Route of exposure:** oral, inhalation, dermal
- **Sources and uses:** Heptanes may be found in gasoline and are widely used as solvents. They are also sold as fuel for outdoor stoves.
- **Mechanism of toxicity:** Petroleum distillates are central nervous system depressants and cause pulmonary damage.
- **Health effects:** Petroleum distillates are aspiration hazards and may cause pulmonary damage, central nervous system depression, and cardiac effects such as cardiac arrhythmias. They may also affect the blood, immune system, liver, and kidney.
- **Carcinogenicity:** N-Heptane is found in gasoline, which is possibly carcinogenic to humans (Group 2B).
- **Acute toxicity:** LD50: 222 mg/kg (Intravenous, Mouse); LC50: 75 g/m3 over 2 hours (Inhalation, Mouse)
- **Treatment:** Treatment is mainly symptomatic and supportive. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3431">T3DB T3D3431</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 142-82-5 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:43098">ChEBI 43098</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| n_heptane | metabolite | 100.205 | C7H16 | PubChem | [8900](https://pubchem.ncbi.nlm.nih.gov/compound/8900) | Rossbach_2018, Yoshida_2010 |

## Start here

> **Rossbach_2018_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> healthy non-smoking male volunteers, n = 20. [Run it in the simulator](drugs/toxin_n_heptane/NHeptane_Rossbach2018_reference.md?tab=Simulation) · [record](drugs/toxin_n_heptane/NHeptane_Rossbach2018_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [Rossbach_2018_reference](drugs/toxin_n_heptane/NHeptane_Rossbach2018_reference.md) | ▶ model + simulator | retention, 1 pool | 2 | Rossbach B et al., Urinary excretion of heptanones, heptan…, Toxicology letters (2018) | [10.1016/j.toxlet.2018.03.031](https://doi.org/10.1016/j.toxlet.2018.03.031) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.90).">rat</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub> | [Yoshida_2010_reference](drugs/toxin_n_heptane/NHeptane_Yoshida2010_reference.md) | — | 1-compartment (no model) | 4 | Yoshida T, Approach to estimation of absorption of…, Journal of applied toxicolo… (2010) | [10.1002/jat.1470](https://doi.org/10.1002/jat.1470) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-05 21:16 | 23:25 | 1/1/0 | 0/0/0 | 0/0/0 | 450,933/37,175 | ollama / glm-5.3-flash | 28 | 6/11 | 28/0 | 0 |

## Coverage

- **PubMed hits:** 154 matched, 152 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yoshida_2010.pdf` | Yoshida T, Approach to estimation of absorption of…, Journal of applied toxicolo… (2010) | popPK | 8 | [10.1002/jat.1470](https://doi.org/10.1002/jat.1470) | [19743389](https://pubmed.ncbi.nlm.nih.gov/19743389) | Rat chamber study with nonlinear compartment toxicokinetic analysis; n-heptane absorption amounts (51 microg extrapolated to human) and kinetics reported, though full rate constants may be in tables not shown. |
| `Rossbach_2018.pdf` | Rossbach B et al., Urinary excretion of heptanones, heptan…, Toxicology letters (2018) | popPK | 7 | [10.1016/j.toxlet.2018.03.031](https://doi.org/10.1016/j.toxlet.2018.03.031) | [29601860](https://pubmed.ncbi.nlm.nih.gov/29601860) | Reports urinary excretion time course and elimination half-lives (&lt;3 h) of n-heptane metabolites in volunteers; numeric half-life values are approximate and detailed values may be in figures/tables not included. |
| `Payne_2002.pdf` | Payne MP et al., Comparison of models for the estimation…, Journal of toxicology and e… (2002) | popPK | 6 | [10.1080/00984100290071171](https://doi.org/10.1080/00984100290071171) | [12133236](https://pubmed.ncbi.nlm.nih.gov/12133236) | n-heptane is one of the test chemicals for which human and rat tissue/blood-air partition coefficients were measured and modeled, but no per-chemical numeric values for n-heptane appear in the evidence (they live in tables/figures not provided). |
| `Jongeneelen_2011.pdf` | Jongeneelen FJ et al., A generic, cross-chemical predictive PB…, The Annals of occupational… (2011) | popPK | 5 | [10.1093/annhyg/mer075](https://doi.org/10.1093/annhyg/mer075) | [21998005](https://pubmed.ncbi.nlm.nih.gov/21998005) | n-Heptane is one of the validation chemicals in a human PBTK model, but no numeric kinetic parameters for heptane appear in the evidence (values likely in model/files or cited studies not shown). |
| `Schäfer_2002.pdf` | Schäfer U et al., Presynaptic effects of moxonidine in is…, The Journal of pharmacology… (2002) | pd | 5 | [10.1124/jpet.102.041657](https://doi.org/10.1124/jpet.102.041657) | [12438540](https://www.ncbi.nlm.nih.gov/pubmed/12438540) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-05 21:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmed_2006 | irrelevant | 0 | 0 | n-Heptane here is a solvent phase in physical-chemistry partition systems, not a toxicokinetic subject; no in vivo kinetic parameters of n-heptane are reported. |
| popPK | Akashi_2023 | irrelevant | 0 | 0 | The paper concerns pregabalin transport at the rat blood-spinal cord barrier; n_heptane only appears as part of an inhibitor's chemical name (2-aminobicyclo-(2,2,1)-heptane-2-carboxylic acid), not as the subject substance. |
| popPK | Apley_2025 | irrelevant | 0 | 0 | n-heptane appears only as a chemical motif conjugated to ceftazidime analogs in an in vitro permeability assay; no toxicokinetic parameters for n-heptane itself are reported. |
| popPK | Ascalone_1996 | irrelevant | 0 | 0 | n-heptane appears only as an HPLC mobile-phase solvent for measuring amisulpride; no kinetic parameters for n-heptane itself. |
| popPK | Atluri_2008 | irrelevant | 1 | 2 | n-Heptane appears only as part of a chemical name (BCH inhibitor), and all kinetic parameters concern L-phenylalanine, not n-heptane as the subject substance. |
| popPK | Bardin_2025 | irrelevant | 0 | 0 | n-Heptane appears only as part of an exhaled breath metabolite name in a CF breathomics study with no kinetic parameters for n-heptane. |
| popPK | Barker_1999 | irrelevant | 0 | 0 | The paper studies amino acid transport in bovine chondrocytes; n-heptane appears only as part of a chemical analogue name ( BCH), with no toxicokinetic parameters. |
| popPK | Barnard_1997 | irrelevant | 0 | 0 | Heptane appears only as a tissue extraction solvent for silicone analysis; no quantitative toxicokinetic parameters for n-heptane are reported. |
| popPK | Baylatry_2010 | irrelevant | 0 | 0 | n-heptane appears only as an analytical reagent (1-heptane sulfonate ion-pair in the mobile phase), not as a study substance. |
| popPK | Bazil_1987 | irrelevant | 0 | 0 | n-Heptane is used only as an extraction solvent/analytical reagent for halothane; all kinetic parameters (partition coefficients) belong to halothane. |
| popPK | Berthod_2011 | irrelevant | 0 | 0 | n-Heptane is only used as a solvent phase for chromatographic partitioning of benzoic acid; no toxicokinetic parameters for n-heptane itself are reported. |
| popPK | Bezek_1988 | irrelevant | 0 | 0 | n-Heptane appears only as an analytical extraction solvent for carbisocaine; no kinetic parameter of n-heptane itself is reported. |
| popPK | Bower_1982 | irrelevant | 0 | 0 | n-Heptane appears only as a heptane:water partition medium for the drugs fentanyl/alfentanil, not as the subject substance; no n-heptane kinetic parameters. |
| popPK | Burczynski_1993 | irrelevant | 1 | 2 | Heptane is only an analytical partitioning technique/reagent for palmitate uptake in hepatocytes, not a kinetic subject with parameters for n_heptane. |
| popPK | Burczynski_1994 | irrelevant | 0 | 2 | n-Heptane appears only as an analytical reagent (heptane-water partition method) for palmitate binding studies in rat hepatocytes, with no kinetic parameters for n-heptane itself. |
| popPK | Burczynski_2001 | irrelevant | 0 | 0 | n-heptane appears only as a partitioning reagent, not as the subject substance; kinetic parameters concern palmitate uptake in rat hepatocytes. |
| popPK | Burczynski_2005 | irrelevant | 1 | 1 | n_heptane appears only as a reagent in heptane/buffer partitioning used to characterize perfusates, not as the subject substance; the kinetic parameters concern palmitate uptake in rat liver. |
| popPK | Busch_1982 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of apalcillin (a penicillin antibiotic) in humans; n-heptane is never mentioned as a study substance. |
| popPK | Cattaneo_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Cerami_1996 | irrelevant | 0 | 0 | n-heptane appears only as heptane sulfonate, an analytical reagent; the substance studied is CNI-1493. |
| popPK | Conradi_1994 | irrelevant | 0 | 2 | n-Heptane appears only as a solvent phase in a partitioning assay for peptide drugs, not as the studied subject substance. |
| popPK | Fiebrich_1979 | irrelevant | 0 | 0 | The kinetic parameters belong to taglutimide (K-2004), not n-heptane; "heptane" appears only in the bicycloheptane chemical moiety of the drug. |
| popPK | Gallo-Molina_2025 | irrelevant | 0 | 0 | Heptane appears only as a chromatographic solvent reagent; the partition coefficients reported (KTHC) belong to THC, not to n_heptane's toxicokinetics. |
| popPK | Gillet_2015 | irrelevant | 0 | 5 | n-Heptane is a membrane-disrupting solvent in a cell-milking/biofuel study of microalgae; the diffusion/partition values describe membrane extraction dynamics, not any toxicokinetic parameter (half-life, clearance, partitioning in animals) of n-heptane. |
| popPK | Goll_2013 | irrelevant | 0 | 0 | n-Heptane is only a chromatography solvent component; no toxicokinetic parameters for n-heptane are reported. |
| popPK | Gong_2004 | irrelevant | 0 | 0 | n-Heptane appears only as a microemulsion component (analytical reagent) in a separation method; no toxicokinetic parameters of heptane are reported. |
| popPK | Grasshoff_2001 | irrelevant | 0 | 0 | n-Heptane appears only as 1-heptane sulfonic acid, an analytical reagent in an HPLC method for obidoxime, with no kinetic parameters for n-heptane. |
| popPK | Hasegawa_1984 | irrelevant | 0 | 0 | n-Heptane appears only as a partition medium/analytical reagent for the drug verapamil, with no toxicokinetic parameters for n-heptane itself. |
| popPK | Hayashi_2005 | irrelevant | 0 | 0 | n_heptane only appears as part of a chemical name (bicyclo[4.1.0]heptane drug ONO-1714); no toxicokinetic parameters for n-heptane itself. |
| popPK | Hefnawy_2019 | irrelevant | 0 | 0 | Heptane appears only as a microemulsion oil-phase component of the analytical method; all kinetic parameters belong to trifluridine/tipiracil, not n_heptane. |
| popPK | Hernandez-Muñoz_2001 | irrelevant | 0 | 2 | n-Heptane is used only as a fatty food simulant in a packaging partition study of aroma compounds, not as the subject of any toxicokinetic parameter, and no numeric values appear in the text. |
| popPK | Hussain_1987 | irrelevant | 0 | 0 | n-Heptane appears only as sodium heptane sulfonate in the HPLC mobile phase, not as a study substance; kinetic parameters are for phenylpropanolamine in dogs. |
| popPK | Iyamu_1998 | irrelevant | 0 | 0 | n-heptane appears only as sodium heptane sulfonate, an analytical reagent in an HPLC method for hydroxyurea; no kinetic parameters for n-heptane itself. |
| popPK | Janoschek_2018 | irrelevant | 0 | 1 | n-Heptane appears only as an extraction solvent/reagent in a chemical engineering study of monoterpenes; no toxicokinetic parameters for n-heptane itself, in any organism. |
| popPK | Jongeneelen_2011 | relevant | 5 | 2 | n-Heptane is one of the validation chemicals in a human PBTK model, but no numeric kinetic parameters for heptane appear in the evidence (values likely in model/files or cited studies not shown). |
| popPK | Karunasekara_2010 | irrelevant | 0 | 0 | n-Heptane is only a solvent phase in a physicochemical partition system, not the subject substance with toxicokinetic parameters. |
| popPK | Karunasekara_2011 | irrelevant | 1 | 0 | n-Heptane is used as an organic solvent phase in an analytical partition system, not as a toxicokinetic subject, so no physiologically relevant kinetic parameters for it are measured. |
| popPK | Karunasekara_2011_2 | irrelevant | 1 | 1 | n-Heptane is only used as a solvent phase for measuring partition coefficients of other compounds, with no toxicokinetic parameters for n-heptane itself. |
| popPK | Kiesewetter_1999 | irrelevant | 0 | 0 | n-Heptane does not appear as a substance; the only "heptane" mention is part of a drug's chemical name (azabicyclo[2.2.1]heptane) in a radiotracer study of FP-TZTP. |
| popPK | Kinabo_1988 | irrelevant | 0 | 0 | The paper concerns the drug isometamidium in cattle; heptane appears only as an analytical reagent (heptane sulphonate ion-pair), with no kinetic parameters. |
| popPK | Kitazume_1991 | irrelevant | 0 | 0 | n-Heptane appears only as a chromatography solvent system component; no toxicokinetic parameters for n-heptane are reported. |
| popPK | Kovalchuk_2005 | irrelevant | 0 | 0 | Physical chemistry study of heptane/water interfacial oscillations with surfactants; no toxicokinetic parameters for n-heptane. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper concerns Pongamia pinnata leaf extract pharmacology; n-heptane never appears as a subject substance (only an unrelated spiro{2,4}heptane plant metabolite), and no n-heptane toxicokinetic parameters exist. |
| popPK | Kállay_1990 | irrelevant | 0 | 0 | n_heptane is used only as an analytical extraction solvent for a different drug (STB); no kinetic parameters for n_heptane itself. |
| popPK | Lançon_1989 | irrelevant | 0 | 2 | The paper is a pharmacokinetic study of dextromoramide in humans; n-heptane appears only as a solvent phase in a heptane/water partition coefficient measurement, not as the subject substance. |
| popPK | Lebeau-Roche_2021 | irrelevant | 0 | 0 | Heptane appears only as an extraction solvent/reagent in an LC-HRMS metabolomics method paper; no toxicokinetic parameters for n-heptane are reported. |
| PGx | Lin_2007 | not_relevant | 0 | 0 | n-Heptane is only used as an extraction solvent; the studied drug is dextromethorphan, so no pharmacogenomic effect on n-heptane PK/PD is reported. |
| popPK | Ma_2015 | irrelevant | 0 | 0 | The kinetic parameters belong to S-propargyl-cysteine (SPRC), not n-heptane; n-heptane appears only as part of the name of an inhibitory amino acid transporter analogue, not as the subject substance. |
| popPK | Muthukrishnan_2024 | irrelevant | 0 | 0 | n-Heptane is not the subject substance; the paper phytochemically screens a plant extract with docking/ADMET predictions and contains no toxicokinetic parameters for n-heptane. |
| popPK | Müller_2020 | irrelevant | 0 | 0 | Heptane appears only as a partition-coefficient parameter in a chemiresistor sensor-material model, not as a toxicokinetic subject; no species or kinetic parameters exist. |
| popPK | Nakajima_2007 | irrelevant | 0 | 0 | The substance studied is 3-[125I]iodo-alpha-methyl-L-tyrosine; n_heptane appears only as part of a chemical name (bicyclo[2.2.1]heptane), with no kinetic parameters for n_heptane. |
| popPK | Nakazono_1991 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Nattel_1983 | irrelevant | 0 | 0 | n-Heptane appears only as the solvent phase in a heptane:water partition measure for lidocaine/quinidine/disopyramide kinetics, not as the subject substance. |
| popPK | Neidlein_1989 | irrelevant | 0 | 1 | n-Heptane appears only as part of the bicycloheptane chemical scaffold of bornaprine; the kinetic parameters are for the drug, not n-heptane itself. |
| popPK | Niesel_1990 | irrelevant | 0 | 0 | n-Heptane appears only as a medium for measuring ropivacaine's partition coefficient; no kinetic parameters of n-heptane itself. |
| popPK | Ogiso_2000 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Omoboyowa_2024 | irrelevant | 0 | 0 | This is an in silico docking/QSAR study of Aframomum melegueta phytochemicals against PDE-5; n_heptane is never the subject substance, and no kinetic parameters (half-life, clearance, partition coefficients) for n_heptane appear. |
| popPK | Paulusma_2025 | irrelevant | 0 | 2 | Materials-science paper on gas adsorption in COFs; heptane is only an analytical probe, not a substance with toxicokinetic parameters in any organism. |
| popPK | Payne_2002 | relevant | 6 | 3 | n-heptane is one of the test chemicals for which human and rat tissue/blood-air partition coefficients were measured and modeled, but no per-chemical numeric values for n-heptane appear in the evidence (they live in tables/figures not provided). |
| popPK | Pei_2019 | irrelevant | 0 | 0 | n-Heptane appears only as a chromatography solvent component, with no toxicokinetic parameters for it anywhere. |
| popPK | Poole_2000 | irrelevant | 0 | 0 | Heptane is only an analytical reagent (oil phase in MEEKC); no toxicokinetic parameters for n-heptane are reported. |
| popPK | Poole_2003 | irrelevant | 0 | 0 | n-Heptane appears only as a component of the microemulsion run buffer (analytical reagent) in a log P estimation method; no toxicokinetic parameters for n-heptane are reported. |
| popPK | Qian_2007 | irrelevant | 0 | 0 | n-Heptane appears only as a solvent phase in physical-chemistry partitioning experiments, not as a toxicokinetic subject substance in any organism. |
| popPK | Rahman_2023 | irrelevant | 0 | 0 | The paper's subject is Senna tora leaf phytochemicals (ADME predictions by web servers); n-heptane appears at most incidentally in a compound name, with no kinetic parameters for it, and numeric values live in tables not provided. |
| popPK | Rappel_2005 | irrelevant | 0 | 0 | Heptane appears only as an analytical reagent (microemulsion phase) for separating platinum drugs, with no toxicokinetic parameters for n-heptane itself. |
| popPK | Ren_2013 | irrelevant | 0 | 0 | Partition coefficients here are chromatographic solvent-system K values for CCC separation chemistry, not toxicokinetic parameters of n-heptane. |
| popPK | Rodríguez-Torres_2020 | irrelevant | 1 | 1 | This is a QCM gas-sensor analytical study; heptane is only a test vapor for polymer-coated sensors, and any partition coefficients are polymer-film/air, not biological toxicokinetic parameters (values also live mainly in figures/tables). |
| popPK | Roehrer_2016 | irrelevant | 0 | 0 | This is a chromatography/chemistry paper; heptane is only a solvent in a biphasic separation system, with no toxicokinetic parameters for n-heptane. |
| popPK | Rossbach_2012 | irrelevant | 2 | 4 | This is an analytical method development and controlled-exposure biomonitoring study reporting blood concentrations and method validation metrics (LOD, recovery), not toxicokinetic parameters such as half-life, clearance, rate constants, or partition coefficients; measured values are given but none are kinetic parameters. |
| popPK | Sallee_1978 | irrelevant | 0 | 0 | n_heptane appears only as a polarity comparator for membrane lipids, not as a study substance with kinetic parameters. |
| popPK | Scagliola_1976 | irrelevant | 0 | 0 | n-Heptane appears only as an analytical extraction solvent for diazepam determination; no kinetic parameters for n-heptane itself are reported. |
| popPK | Scasnár_1987 | irrelevant | 0 | 2 | n-Heptane appears only as an analytical extraction solvent; all kinetic parameters belong to heptacaine (HCP), not n-heptane itself. |
| popPK | Schwarz_2017 | irrelevant | 0 | 0 | Heptane appears only as an analytical/solvent reagent; all kinetic parameters concern estradiol-17β in mussels, not n_heptane. |
| popPK | Schürmann_1978 | irrelevant | 0 | 0 | n-heptane appears only as an analytical partitioning solvent for measuring drug lipophilicity (propranolol/atenolol), not as the study substance with kinetic parameters. |
| popPK | Shah_2016 | irrelevant | 0 | 0 | n-Heptane appears only as a mentioned-toxicity analytical extraction solvent comparison; the kinetic parameters (AUC etc.) belong to diclofenac. |
| popPK | Sharma_2012 | irrelevant | 0 | 0 | Heptane appears only as a microemulsion solvent in nanoparticle synthesis, with no toxicokinetic parameters for n_heptane. |
| popPK | Su_2005 | irrelevant | 0 | 0 | The substance studied is pregabalin; n-heptane appears only as part of a chemical name of an inhibitor (2-aminobicyclo(2,2,1)heptane-2-carboxylic acid), with no n-heptane kinetic parameters. |
| popPK | Sánchez-Moyano_1992 | irrelevant | 0 | 0 | n-Heptane is used only as an aprotic reference solvent for chromatographic partitioning of anilines; no toxicokinetic parameters of n-heptane itself are reported. |
| popPK | Takruri_1977 | irrelevant | 0 | 0 | n-Heptane appears only as a reference solvent system for barbiturate partition coefficients; no kinetic parameters for n-heptane itself are reported, and the numeric values concern other drugs. |
| popPK | Tang_2025 | irrelevant | 0 | 0 | n-Heptane is not a study substance — only incidental mentions of similar-named compounds (7-oxabicyclo[2.2.1]heptane, γ-heptalactone) appear in a human breath/blood metabolomics fingerprinting study with no kinetic parameters. |
| popPK | Testa_1980 | irrelevant | 0 | 0 | n-heptane appears only as a partition-coefficient solvent for amphetamine drugs, not as a substance with its own toxicokinetic parameters. |
| popPK | Tohyama_2004 | irrelevant | 0 | 0 | n-Heptane appears only as part of the name of an inhibitor (2-aminobicyclo-(2,2,1)-heptane-2-carboxylic acid; BCH); all kinetic parameters concern thyroxine transport in mouse, not n-heptane disposition. |
| popPK | Triebig_1983 | irrelevant | 3 | 1 | This is a review repeating toxicokinetic knowledge of n-heptane among many substances, with no numeric kinetic parameters present in the evidence. |
| popPK | Tsukagoshi_2000 | irrelevant | 1 | 1 | Parameters concern solvent accumulation/efflux kinetics in E. coli, not toxicokinetics of n-heptane in humans or animals; no numeric values present. |
| popPK | Vanhoute_2009 | irrelevant | 0 | 0 | n-Heptane appears only as a heptanesulfonic acid ion-pairing reagent in a peptide extraction study; no toxicokinetic parameters for n-heptane itself. |
| popPK | Villemagne_1997 | irrelevant | 0 | 0 | The paper concerns the PET radiotracer 18F-FPH (an epibatidine analog with a heptane-derived ring in its name); n_heptane itself is never the subject and no kinetic parameters for it are reported. |
| popPK | Wand_2018 | irrelevant | 0 | 0 | This is a computational chemistry methods paper about calculating chemical potentials; n-heptane is only a solvent used to compute pyrene's partition coefficient, with no toxicokinetic parameters for n-heptane itself. |
| PGx | Wardhana_2019 | not_relevant | 0 | 0 | Paper is about efavirenz crystal polymorphism using n-heptane as a recrystallization solvent, with no pharmacogenomic effects on PK/PD parameters. |
| popPK | Weiss_2024 | irrelevant | 1 | 1 | This is a human biomonitoring/exposure study reporting only blood/urine concentrations of n-heptane (a biomarker of exposure), not any kinetic parameter for n-heptane itself; the only half-life mentioned (&lt;1 h) belongs to n-hexane. |
| popPK | Wick_2002 | irrelevant | 0 | 2 | Monte Carlo simulation of gas-liquid chromatographic partitioning in squalane — no biological system, species, or toxicokinetic parameters; it is an analytical/physical-chemistry study, though partition-coefficient-like numbers do appear in the abstract. |
| popPK | Zhang_2008 | irrelevant | 0 | 0 | n-Heptane appears only as a normal-phase HPLC mobile-phase solvent, not as a substance whose kinetics are studied; no toxicokinetic parameters for it exist here. |
| popPK | Zhang_2013 | irrelevant | 0 | 0 | n-Heptane appears only as a chromatographic solvent in a natural-product isolation method, with no toxicokinetic parameters. |
| popPK | Zheng_2026 | irrelevant | 2 | 4 | Exhaled n-heptane concentrations and fold changes are reported in human divers, but no toxicokinetic parameter (half-life, rate constant, partition coefficient, clearance, or model) is presented; only concentration time-course medians and relative changes, partly in figures/tables. |
| popPK | el_1991 | irrelevant | 1 | 3 | n-Heptane is only a solvent phase in physicochemical partitioning correlations, not a toxicokinetic subject, though numeric partition coefficients/parameters do appear in the paper. |
| popPK | el_1993 | irrelevant | 0 | 2 | n-Heptane appears only as an aqueous partitioning solvent for cyclosporin A, not as the toxicokinetic subject substance, and no numeric kinetic parameter values for n-heptane appear in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bn_heptane%5D&amp;body=Drug%3A%20n_heptane%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_n_heptane%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-05 21:13 UTC</sub>
