cmake_minimum_required(VERSION 3.16)

project(ityopya_fayda_identification_number
  VERSION 0.1.0
  DESCRIPTION "Validate the Fayda Identification Number (FIN) of Ethiopia"
  HOMEPAGE_URL "https://github.com/publicprojects-io/ityopya-fayda-identification-number/tree/main/implementations/cpp"
  LANGUAGES CXX)

include(GNUInstallDirs)

# The header-only library: link publicprojects::ityopya_fayda_identification_number to get the include path and C++17.
add_library(ityopya_fayda_identification_number INTERFACE)
add_library(publicprojects::ityopya_fayda_identification_number ALIAS ityopya_fayda_identification_number)
target_include_directories(ityopya_fayda_identification_number INTERFACE
  $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
  $<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}>)
target_compile_features(ityopya_fayda_identification_number INTERFACE cxx_std_17)

# cmake --install puts the header and a package configuration in place, so that
# find_package(ityopya_fayda_identification_number CONFIG REQUIRED) provides publicprojects::ityopya_fayda_identification_number.
install(TARGETS ityopya_fayda_identification_number EXPORT ityopya_fayda_identification_number-targets)
install(DIRECTORY include/ DESTINATION ${CMAKE_INSTALL_INCLUDEDIR})
install(EXPORT ityopya_fayda_identification_number-targets
  FILE ityopya_fayda_identification_numberConfig.cmake
  NAMESPACE publicprojects::
  DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/ityopya_fayda_identification_number)

# The tests build only when this is the top-level project, not when it is fetched by another.
if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)
  option(BUILD_TESTING "Build the tests" ON)
  if(BUILD_TESTING)
    enable_testing()
    add_executable(test_ityopya_fayda_identification_number tests/test_ityopya_fayda_identification_number.cpp tests/second_unit.cpp)
    target_link_libraries(test_ityopya_fayda_identification_number PRIVATE publicprojects::ityopya_fayda_identification_number)
    set_target_properties(test_ityopya_fayda_identification_number PROPERTIES CXX_EXTENSIONS OFF)
    if(MSVC)
      target_compile_options(test_ityopya_fayda_identification_number PRIVATE /W4 /WX /utf-8)
    else()
      target_compile_options(test_ityopya_fayda_identification_number PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion -Wshadow)
    endif()
    add_test(NAME test_ityopya_fayda_identification_number COMMAND test_ityopya_fayda_identification_number)
  endif()
endif()
