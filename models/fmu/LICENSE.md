# Licence of the template FMUs in `models/fmu/`

Each `<Template>.fmu` is a generic model template exported by OpenModelica, a zip archive with a
compiled binary and its C sources in `sources/`. The Pharmacolibrary pipeline copies them from its
knowledge base. Every published model of that structure is driven by one of these templates and a
parameter file.

The FMUs are distributed under the **GNU General Public License, version 3**
([`licenses/GPL-3.0.txt`](../../licenses/GPL-3.0.txt)). Sixteen files of their OpenModelica FMI
runtime allow only GPL-3.0 or the OSMC Public License (OSMC-PL). One of them is
`fmi-export/fmu2_model_interface.c`. Outside OSMC membership, GPL-3.0 applies to them. All
other runtime files also allow BSD-3-Clause. The files and their headers are listed in
[`licenses/OpenModelica-runtime.txt`](../../licenses/OpenModelica-runtime.txt).

OpenModelica also copies two runtime files that no model file includes:
`simulation/solver/sundials_util.h` (AGPL-3.0 or OSMC-PL 1.8) and
`simulation/solver/nonlinearValuesList.h` (GPL-3.0 and OSMC-PL). The pipeline removes them
(`python -m pharmacolib.export.fmu --prune-sources`), so these FMUs do not contain them.

The complete corresponding source is the `sources/` folder in each archive, together with the
Modelica class of the same name in the
[Pharmacolibrary](https://github.com/creative-connections/Pharmacolibrary) library (BSD-3-Clause).

The FMUs also bundle permissively licensed components: SUNDIALS CVODE, the FMI headers,
ModelicaExternalC, ModelicaMatIO, LAPACK/BLAS, libf2c, MINPACK, uthash, C99-snprintf and
safe-math. Their copyright holders, licences and notices are listed in
[`assets/fmu/LICENSE.md`](../../assets/fmu/LICENSE.md), and the full texts are in
[`licenses/`](../../licenses/).

This product includes software developed by the University of Chicago, as Operator of Argonne
National Laboratory.
